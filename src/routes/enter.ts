import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/enter")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { enterResponse } = await import("@/lib/access.server");
        return enterResponse(request);
      },
    },
  },
});
