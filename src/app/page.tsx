import { redirect } from "next/navigation";

// Redirect root to /chat as the default landing.
// The dashboard layout wraps all (dashboard) routes including /chat.
export default function RootPage() {
  redirect("/chat");
}
