import { githubUrl, siteUrl } from "../site-config.ts";
import releaseFacts from "./release-facts.json" with { type: "json" };

const tag = `v${releaseFacts.version}`;

export const productFacts = {
  name: "Logic Pro MCP",
  version: releaseFacts.version,
  release: releaseFacts,
  githubUrl,
  siteUrl,
  setupUrl: `${githubUrl}/blob/${tag}/docs/SETUP.md`,
  readmeUrl: `${githubUrl}/blob/${tag}/README.md`,
  apiUrl: `${githubUrl}/blob/${tag}/docs/API.md`,
  securityUrl: `${githubUrl}/blob/${tag}/SECURITY.md`,
  changelogUrl: `${githubUrl}/blob/main/CHANGELOG.md`,
  requirements: "macOS 14+ for the server. Logic Pro 13.0 is the declared current version; the supported floor is 12.0.1, on a best-effort basis. Desktop Logic Pro is the qualified variant; Logic Pro Creator Studio can be targeted, but control of it has not been qualified.",
  qualification: "On Logic Pro 13.0.1 (build 7801.111.1), 41 of 164 operations are live-qualified. The qualification list gives a reason for each of the 123 unqualified operations.",
  qualificationUrl: `${githubUrl}/blob/${tag}/docs/qualification/NOT_QUALIFIED_ON_LOGIC13.md`,
  locales: "The 3.24.0 release build was checked on Logic Pro 13.0.1: the full release check in two languages, Korean and English, and a short check in all ten Logic languages.",
  installCommand: [
    "brew tap MongLong0214/logic-pro-mcp https://github.com/MongLong0214/logic-pro-mcp",
    "brew trust monglong0214/logic-pro-mcp",
    "brew install logic-pro-mcp",
  ].join("\n"),
  claudeCodeCommand: "claude mcp add --transport stdio --scope user logic-pro -- LogicProMCP",
  permissionGuide: "Run logic_system permissions in your client. Grant Accessibility and Automation for Logic Pro and System Events to the reported TCC principal, which can be the client or LogicProMCP itself. Check PostEvent separately and verify again in the same client.",
  permissionCommand: "LogicProMCP --check-permissions",
} as const;

export const doctorCommand = (client: "claude-code" | "claude-desktop" | "cursor" | "vscode") =>
  `LogicProMCP doctor --profile core --client ${client}`;

export function releaseNotesMarkdown() {
  const release = productFacts.release;
  return [release, release.ko].map((notes, index) => [
    index ? `## v${release.version} 변경 사항` : `## What changed in ${release.version}`,
    notes.fix,
    notes.affected,
    index ? "## 3.23.2" : "## In 3.23.2",
    notes.earlier,
    index ? "## 3.24.0의 새로운 기능" : "## New in 3.24.0",
    notes.changes.map((change) => `- ${change}`).join("\n"),
    notes.knownLimits,
    notes.measurementScope,
  ].join("\n\n")).join("\n\n");
}
