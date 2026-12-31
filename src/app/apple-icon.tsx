import { renderLogo } from "@/lib/logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS rounds the corners itself, so this one stays square.
export default function AppleIcon() {
  return renderLogo(180, 0);
}
