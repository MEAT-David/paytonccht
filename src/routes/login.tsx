import { Lock } from "@/components/ccht/lock";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/login")({
  component: function Login() {
    return <Lock />;
  },
});
