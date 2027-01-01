export const SITE_URL = "https://fynt.in";
export const SITE_NAME = "Fynt";
export const SITE_TITLE =
  "Fynt: Open-Source, Self-Hostable Workflow Automation";
export const SITE_DESCRIPTION =
  "Open-source workflow automation you can self-host. Wire OpenAI, Anthropic and Gemini to GitHub, Notion, Slack and Discord on a visual canvas.";
export const GITHUB_URL = "https://github.com/abhinavkale-dev/fynt";
export const X_URL = "https://x.com/Abhinavstwt";

export const PUBLIC_SITEMAP_PATHS = ["/", "/privacy", "/terms"] as const;

export function absoluteUrl(path: string): string {
  if (path === "/") {
    return SITE_URL;
  }
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
