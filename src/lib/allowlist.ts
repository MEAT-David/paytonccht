const ALLOWED_IDS = ["1823067442031026176", "3410392999"];
const ALLOWED_HANDLES = ["david_m_tx_", "payton_mckee"];

/** True when any identity fragment is one of the two allowed X accounts. */
export function identityAllowed(parts: readonly (string | null | undefined)[]): boolean {
  const blob = parts
    .filter((part): part is string => Boolean(part))
    .join(" ")
    .toLowerCase();
  if (!blob) return false;
  return ALLOWED_IDS.some((id) => blob.includes(id)) || ALLOWED_HANDLES.some((handle) => blob.includes(handle));
}
