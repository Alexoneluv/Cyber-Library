/** Single Cyberpunk Hacker Radio stream (TASK-016). Do not invent other IDs. */
export const CHILL_VIDEO = {
  id: "sjSnCKudqj0",
  title: "Cyberpunk Hacker Radio",
  subtitle: "encrypted uplink · pirate freq",
  watchUrl: "https://www.youtube.com/watch?v=sjSnCKudqj0",
} as const;

export function getChillEmbedOrigin(): string {
  return "https://www.youtube-nocookie.com";
}
