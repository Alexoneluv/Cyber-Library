/** Single Cyberpunk Hacker Radio stream. Do not invent other IDs. */
export const CHILL_VIDEO = {
  id: "sjSnCKudqj0",
  title: "Cyberpunk Hacker Radio",
  subtitle: "encrypted uplink · HD pirate freq",
  watchUrl: "https://www.youtube.com/watch?v=sjSnCKudqj0",
  /** Preferred IFrame playback qualities (highest first). */
  preferredQualities: ["highres", "hd1080", "hd720"] as const,
  /** Default YouTube volume (0–100) when unmuted. */
  defaultVolume: 50,
} as const;

export function getChillEmbedOrigin(): string {
  return "https://www.youtube-nocookie.com";
}
