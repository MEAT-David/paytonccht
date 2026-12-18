import { tutorBrief, tutorReply, tutorStart, type TutorCall } from "@/lib/ccht/api";
import type { Mode, SectionId } from "@/lib/ccht/types";
import { useEffect, useRef, useState } from "react";

type Line = { id: string; role: "user" | "tutor"; text: string };

const LIVE_TUTOR = "live-tutor";
const LIVE_USER = "live-user";

const WORKLET = `
class CchtPcm extends AudioWorkletProcessor {
  constructor() {
    super();
    this.step = sampleRate / 24000;
    this.acc = 0;
    this.batch = [];
  }
  process(inputs) {
    const channel = inputs[0] && inputs[0][0];
    if (!channel) return true;
    for (let i = 0; i < channel.length; i++) {
      this.acc += 1;
      if (this.acc >= this.step) {
        this.acc -= this.step;
        const sample = Math.max(-1, Math.min(1, channel[i]));
        this.batch.push(sample < 0 ? sample * 0x8000 : sample * 0x7fff);
      }
    }
    if (this.batch.length >= 2400) {
      const pcm = new Int16Array(this.batch);
      this.port.postMessage(pcm.buffer, [pcm.buffer]);
      this.batch = [];
    }
    return true;
  }
}
registerProcessor("ccht-pcm", CchtPcm);
`;

let playCtx: AudioContext | null = null;
let micCtx: AudioContext | null = null;
let playGain: GainNode | null = null;
/** Kept for the whole visit so the phone asks for the mic once, not on every tap. */
let heldMic: MediaStream | null = null;

function usableMic(): MediaStream | null {
  const track = heldMic?.getAudioTracks()[0];
  if (!track || track.readyState === "ended") {
    heldMic = null;
    return null;
  }
  return heldMic;
}

async function micStream(): Promise<MediaStream> {
  const existing = usableMic();
  if (existing) return existing;
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 },
    video: false,
  });
  heldMic = stream;
  return stream;
}

function audioCtor(): typeof AudioContext | null {
  return window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext ?? null;
}

function ensurePlay(): AudioContext | null {
  const Ctor = audioCtor();
  if (!Ctor) return null;
  if (!playCtx || playCtx.state === "closed") {
    playCtx = new Ctor();
    playGain = playCtx.createGain();
    playGain.gain.value = 2.6;
    playGain.connect(playCtx.destination);
  }
  if (playCtx.state === "suspended") void playCtx.resume();
  return playCtx;
}

function ensureMic(): AudioContext | null {
  const Ctor = audioCtor();
  if (!Ctor) return null;
  if (!micCtx || micCtx.state === "closed") micCtx = new Ctor();
  if (micCtx.state === "suspended") void micCtx.resume();
  return micCtx;
}

/** Call from the tap that opens the tutor so iOS will allow sound. */
export function primeTutorAudio(): void {
  ensurePlay();
}

function sessionUpdate(instructions: string, transcribe: boolean) {
  return {
    type: "session.update",
    session: {
      instructions,
      voice: "eve",
      turn_detection: { type: "server_vad", silence_duration_ms: 2500, prefix_padding_ms: 400 },
      audio: {
        input: {
          format: { type: "audio/pcm", rate: 24000 },
          transport: "json",
          ...(transcribe ? { transcription: { model: "grok-transcribe" } } : {}),
        },
        output: {
          format: { type: "audio/pcm", rate: 24000 },
          transport: "json",
        },
      },
    },
  };
}

function toBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const size = 0x8000;
  for (let i = 0; i < bytes.length; i += size) {
    binary += String.fromCharCode(...bytes.subarray(i, i + size));
  }
  return btoa(binary);
}

function fromBase64(value: string): Uint8Array {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

/** Interim transcripts arrive as the same sentence growing. Keep one bubble. */
function applyUserTranscript(prev: Line[], incoming: string): Line[] {
  const text = incoming.trim();
  if (!text) return prev;
  let start = prev.length;
  while (start > 0 && prev[start - 1]?.role === "user") start -= 1;
  const prior = prev
    .slice(start)
    .map((line) => line.text.trim())
    .filter(Boolean)
    .reduce((longest, line) => (line.length > longest.length ? line : longest), "");
  // Live transcripts resend the whole sentence. A short piece is only a new tail.
  const chosen = !prior || text.length >= prior.length * 0.6 ? text : `${prior} ${text}`.trim();
  return [...prev.slice(0, start), { id: LIVE_USER, role: "user", text: chosen }];
}

function textOf(event: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const value = event[key];
    if (typeof value === "string" && value.trim()) return value;
  }
  return "";
}

export function Tutor({
  questionId,
  order,
  picked,
  revealed,
  stem,
  choices,
  answer,
  mode,
  setSection,
  index,
  total,
  timed,
  onClose,
}: {
  questionId: string;
  order: number[];
  picked: number | null;
  revealed: boolean;
  stem: string;
  choices: string[];
  answer: number | null;
  mode: Mode;
  setSection: SectionId | "mix";
  index: number;
  total: number;
  timed: boolean;
  onClose: () => void;
}) {
  const call: TutorCall = {
    id: questionId,
    order: [order[0] ?? 0, order[1] ?? 1, order[2] ?? 2, order[3] ?? 3],
    picked: revealed ? picked : null,
    mode,
    setSection,
    index,
    total,
  };
  const callRef = useRef(call);
  callRef.current = call;

  const [lines, setLines] = useState<Line[]>([]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<"connecting" | "live" | "typed">("connecting");
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const linesRef = useRef(lines);
  linesRef.current = lines;
  const listRef = useRef<HTMLDivElement | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const modeRef = useRef<"voice" | "typed">("voice");
  const listeningRef = useRef(false);
  const assistantRef = useRef("");
  const sourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const nextTimeRef = useRef(0);
  const streamRef = useRef<MediaStream | null>(null);
  const nodeRef = useRef<AudioWorkletNode | null>(null);
  const workletReady = useRef(false);
  const transcribeRef = useRef(true);
  const instructionsRef = useRef("");

  function stopPlayback() {
    for (const source of sourcesRef.current) {
      try {
        source.stop();
      } catch {
        /* already stopped */
      }
    }
    sourcesRef.current = [];
    nextTimeRef.current = 0;
    setSpeaking(false);
  }

  function playPcm(b64: string) {
    const ctx = playCtx;
    if (!ctx || ctx.state === "closed" || !playGain) return;
    const bytes = fromBase64(b64);
    const samples = Math.floor(bytes.byteLength / 2);
    if (!samples) return;
    const view = new DataView(bytes.buffer, bytes.byteOffset, samples * 2);
    const floats = new Float32Array(samples);
    for (let i = 0; i < samples; i++) floats[i] = view.getInt16(i * 2, true) / 32768;
    const buffer = ctx.createBuffer(1, samples, 24000);
    buffer.copyToChannel(floats, 0);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(playGain);
    const start = Math.max(ctx.currentTime + 0.04, nextTimeRef.current);
    source.start(start);
    nextTimeRef.current = start + buffer.duration;
    sourcesRef.current.push(source);
    setSpeaking(true);
    source.onended = () => {
      sourcesRef.current = sourcesRef.current.filter((item) => item !== source);
      if (sourcesRef.current.length === 0) setSpeaking(false);
    };
  }

  function stopMic() {
    listeningRef.current = false;
    nodeRef.current?.disconnect();
    nodeRef.current = null;
    heldMic?.getAudioTracks().forEach((track) => {
      track.enabled = false;
    });
    streamRef.current = null;
    setListening(false);
  }

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [lines, busy, note]);

  useEffect(() => {
    let cancelled = false;
    primeTutorAudio();
    ensureMic();

    function onEvent(raw: string) {
      let event: Record<string, unknown>;
      try {
        event = JSON.parse(raw) as Record<string, unknown>;
      } catch {
        return;
      }
      const type = typeof event.type === "string" ? event.type : "";
      if (type === "error") {
        const message =
          typeof event.message === "string"
            ? event.message
            : typeof (event.error as { message?: string } | undefined)?.message === "string"
              ? (event.error as { message: string }).message
              : "";
        if (/cancel|buffer|empty|commit|no audio/i.test(message)) return;
        if (transcribeRef.current && /transcri/i.test(message)) {
          transcribeRef.current = false;
          const ws = wsRef.current;
          if (ws && ws.readyState === WebSocket.OPEN && instructionsRef.current) {
            ws.send(JSON.stringify(sessionUpdate(instructionsRef.current, false)));
          }
          return;
        }
        if (message && message.length < 180) setNote(message);
        return;
      }
      if (type === "response.created") {
        setLines((prev) => prev.map((line) => (line.id === LIVE_USER ? { ...line, id: crypto.randomUUID() } : line)));
      }
      if (type === "response.output_audio.delta" || type === "response.audio.delta") {
        const delta = textOf(event, ["delta", "audio"]);
        if (delta) playPcm(delta);
      }
      if (
        type === "response.output_audio_transcript.delta" ||
        type === "response.audio_transcript.delta" ||
        type === "response.output_text.delta" ||
        type === "response.text.delta"
      ) {
        const delta = textOf(event, ["delta"]);
        if (!delta) return;
        assistantRef.current += delta;
        const text = assistantRef.current;
        setLines((prev) => {
          const last = prev[prev.length - 1];
          if (last?.id === LIVE_TUTOR) return [...prev.slice(0, -1), { ...last, text }];
          return [...prev, { id: LIVE_TUTOR, role: "tutor", text }];
        });
      }
      if (type.includes("input_audio_transcription")) {
        const text = textOf(event, ["transcript", "delta", "text"]);
        if (!text) return;
        setLines((prev) => applyUserTranscript(prev, text));
      }
      if (type === "response.done") {
        assistantRef.current = "";
        setLines((prev) => prev.map((line) => (line.id === LIVE_TUTOR ? { ...line, id: crypto.randomUUID() } : line)));
      }
    }

    let opened = false;

    void (async () => {
      try {
        const started = await tutorStart({ data: callRef.current });
        if (cancelled) return;
        if (!started.ok) {
          modeRef.current = "typed";
          setStatus("typed");
          setNote(started.error);
          return;
        }
        if (!started.token) {
          modeRef.current = "typed";
          setStatus("typed");
          setNote("Voice didn't start. You can still type.");
          return;
        }
        instructionsRef.current = started.instructions;
        const ws = new WebSocket("wss://api.x.ai/v1/realtime?model=grok-voice-latest", [
          `xai-client-secret.${started.token}`,
        ]);
        wsRef.current = ws;
        ws.onopen = () => {
          if (cancelled) return;
          opened = true;
          modeRef.current = "voice";
          setNote(null);
          ws.send(JSON.stringify(sessionUpdate(started.instructions, transcribeRef.current)));
          setStatus("live");
        };
        ws.onmessage = (message) => {
          if (typeof message.data === "string") onEvent(message.data);
        };
        ws.onclose = () => {
          if (cancelled) return;
          modeRef.current = "typed";
          setStatus("typed");
          setNote(opened ? "Voice ended. You can still type." : "Voice didn't connect. You can still type.");
        };
      } catch {
        if (cancelled) return;
        modeRef.current = "typed";
        setStatus("typed");
        setNote("The tutor didn't connect. Close it and try again.");
      }
    })();

    return () => {
      cancelled = true;
      stopMic();
      stopPlayback();
      wsRef.current?.close();
      wsRef.current = null;
      if (playCtx && playCtx.state !== "closed") void playCtx.close();
      if (micCtx && micCtx.state !== "closed") void micCtx.close();
      playCtx = null;
      micCtx = null;
      playGain = null;
    };
    // One socket per question. A later answer updates the brief without reconnecting.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionId]);

  useEffect(() => {
    const ws = wsRef.current;
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    let cancelled = false;
    void tutorBrief({ data: callRef.current }).then((result) => {
      if (cancelled || !result.ok || ws.readyState !== WebSocket.OPEN) return;
      ws.send(JSON.stringify(sessionUpdate(result.instructions, transcribeRef.current)));
    });
    return () => {
      cancelled = true;
    };
  }, [revealed, picked, questionId]);

  async function toggleMic() {
    const ws = wsRef.current;
    if (listeningRef.current) {
      stopMic();
      ws?.send(JSON.stringify({ type: "input_audio_buffer.clear" }));
      return;
    }
    const ctx = ensureMic();
    if (!ctx || !ws || ws.readyState !== WebSocket.OPEN) {
      setNote("Voice isn't up. Type the question instead.");
      return;
    }
    try {
      await ctx.resume();
      ensurePlay();
      ws.send(JSON.stringify({ type: "input_audio_buffer.clear" }));
      const stream = await micStream();
      stream.getAudioTracks().forEach((track) => {
        track.enabled = true;
      });
      streamRef.current = stream;
      if (!workletReady.current) {
        const url = URL.createObjectURL(new Blob([WORKLET], { type: "application/javascript" }));
        await ctx.audioWorklet.addModule(url);
        URL.revokeObjectURL(url);
        workletReady.current = true;
      }
      const source = ctx.createMediaStreamSource(stream);
      const node = new AudioWorkletNode(ctx, "ccht-pcm");
      const sink = ctx.createGain();
      sink.gain.value = 0;
      source.connect(node);
      node.connect(sink);
      sink.connect(ctx.destination);
      node.port.onmessage = (event: MessageEvent<ArrayBuffer>) => {
        if (!listeningRef.current) return;
        const socket = wsRef.current;
        if (!socket || socket.readyState !== WebSocket.OPEN) return;
        socket.send(JSON.stringify({ type: "input_audio_buffer.append", audio: toBase64(event.data) }));
      };
      nodeRef.current = node;
      listeningRef.current = true;
      setListening(true);
      setNote(null);
    } catch {
      stopMic();
      setNote("The mic is blocked. You can still type.");
    }
  }

  async function sendText() {
    const text = draft.trim();
    if (!text || busy) return;
    primeTutorAudio();
    setDraft("");
    setNote(null);
    const prior = linesRef.current.filter((line) => line.id !== LIVE_TUTOR && line.id !== LIVE_USER);
    const next = [...prior, { id: crypto.randomUUID(), role: "user" as const, text }];
    setLines(next);
    stopPlayback();
    const ws = wsRef.current;
    if (modeRef.current === "voice" && ws && ws.readyState === WebSocket.OPEN) {
      assistantRef.current = "";
      ws.send(JSON.stringify({ type: "response.cancel" }));
      ws.send(
        JSON.stringify({
          type: "conversation.item.create",
          item: { type: "message", role: "user", content: [{ type: "input_text", text }] },
        }),
      );
      ws.send(JSON.stringify({ type: "response.create" }));
      return;
    }
    setBusy(true);
    const reply = await tutorReply({
      data: {
        call: callRef.current,
        turns: next.map((line) => ({ role: line.role === "tutor" ? "assistant" : "user", text: line.text })),
      },
    });
    setBusy(false);
    if (!reply.ok) {
      setNote(reply.error);
      return;
    }
    setLines((current) => [...current, { id: crypto.randomUUID(), role: "tutor", text: reply.text }]);
  }

  const statusLine = listening ? "Your turn" : speaking ? "Speaking" : status === "connecting" ? "Connecting" : "Ready";

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-bg" role="dialog" aria-modal="true" aria-label="Tutor">
      <header className="flex items-center justify-between gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div>
          <p className="text-base font-semibold text-primary">Tutor</p>
          <p className="text-base text-muted">{statusLine}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="min-h-12 shrink-0 rounded-full px-3 text-base font-semibold text-ink"
        >
          Back to question
        </button>
      </header>
      {timed ? (
        <p className="px-4 pt-2 text-base font-semibold text-accent">The drink-run clock does not stop.</p>
      ) : null}
      <section className="mx-4 mt-3 max-h-[38vh] overflow-y-auto rounded-2xl border border-line bg-surface px-4 py-3" aria-label="This question">
        <p className="text-lg font-semibold leading-snug text-ink">{stem}</p>
        <ul className="mt-3 grid gap-2">
          {order.map((choiceIndex, displayIndex) => {
            const isCorrect = revealed && answer === choiceIndex;
            const isPicked = revealed && picked === choiceIndex;
            return (
              <li key={choiceIndex} className="text-base leading-snug text-ink">
                <span className="font-semibold">{["A", "B", "C", "D"][displayIndex]}.</span> {choices[choiceIndex]}
                {isCorrect ? <span className="ml-2 font-semibold text-primary">Correct</span> : null}
                {isPicked && !isCorrect ? <span className="ml-2 font-semibold text-accent">Not this one</span> : null}
              </li>
            );
          })}
        </ul>
      </section>
      <div ref={listRef} className="mt-3 flex-1 space-y-3 overflow-y-auto px-4 pb-3">
        {lines.length === 0 ? (
          <p className="text-lg leading-relaxed text-muted">
            {revealed ? "Ask why that answer is the one." : "It will not name the letter until you pick one."}
          </p>
        ) : null}
        {lines.map((line) => (
          <p
            key={line.id}
            className={
              line.role === "user"
                ? "ml-8 rounded-2xl bg-primary-soft px-4 py-3 text-lg leading-relaxed text-ink"
                : "mr-6 text-lg leading-relaxed text-ink"
            }
          >
            <span className="mb-1 block text-base font-semibold text-muted">{line.role === "user" ? "You" : "Grok"}</span>
            {line.text}
          </p>
        ))}
        {busy ? <p className="text-lg text-muted">Thinking.</p> : null}
        {note ? <p className="text-base text-accent">{note}</p> : null}
      </div>
      <div className="border-t border-line px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex w-full max-w-lg flex-col gap-3">
          <div className="flex items-end gap-2">
            <textarea
              value={draft}
              rows={2}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void sendText();
                }
              }}
              placeholder="Ask about this question"
              className="min-h-16 flex-1 resize-none rounded-2xl border border-line bg-surface px-4 py-3 text-lg text-ink"
            />
            <button
              type="button"
              onClick={() => void sendText()}
              disabled={busy || !draft.trim()}
              className="min-h-16 shrink-0 rounded-2xl bg-primary px-4 text-lg font-semibold text-primary-ink disabled:opacity-40"
            >
              Send
            </button>
          </div>
          <button
            type="button"
            onClick={() => void toggleMic()}
            disabled={status !== "live"}
            className="flex min-h-16 w-full items-center justify-center rounded-2xl border border-line bg-surface text-lg font-semibold text-ink disabled:opacity-40"
          >
            {listening ? "Mute" : "Discuss"}
          </button>
        </div>
      </div>
    </div>
  );
}
