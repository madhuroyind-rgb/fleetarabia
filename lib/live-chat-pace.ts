// How often the chat box asks the CRM for new messages (owner 2026-12-26: "build it for 1000 chats").
// Every open chat box asks through this site's one server, so the pace decides how many chats the CRM
// can carry: 1000 boxes asking every 3 s is about 330 asks a second; at this pace about 100.
//
//   something said in the last minute   every 3 s  (a reply shows almost at once)
//   quiet for 1 to 5 minutes            every 8 s
//   quiet for longer                    every 15 s
//   chat box closed                     every 30 s (a reply then lights the button)
//   the CRM asked us to slow down       every 30 s

export const PACE_MS = { talking: 3000, quiet: 8000, idle: 15000, closed: 30000, refused: 30000 } as const;

export function nextAskIn(open: boolean, quietForMs: number, refused = false): number {
  if (refused) return PACE_MS.refused;
  if (!open) return PACE_MS.closed;
  if (quietForMs < 60_000) return PACE_MS.talking;
  if (quietForMs < 300_000) return PACE_MS.quiet;
  return PACE_MS.idle;
}
