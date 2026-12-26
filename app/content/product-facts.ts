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
  qualification: "On Logic Pro 13.0 (build 7801), 39 of 160 operations are live-qualified. The qualification list gives a reason for each of the 121 unqualified operations.",
  qualificationUrl: `${githubUrl}/blob/${tag}/docs/qualification/NOT_QUALIFIED_ON_LOGIC13.md`,
  locales: "On Logic Pro 13.0 (7801), 116 commands run one after another in a test project. For 89 of them the result is compared with what Logic itself shows. The other 27 are checked by their reply only. No run below had a failure. English, Japanese and Spanish: all 116 on the release file. Korean, German, French and Simplified Chinese: all 116 on the previous candidate. The release file differs from it only in how it waits for Logic’s output, input and send menus to close (#2017). Italian, Brazilian Portuguese and Traditional Chinese: all 116 on an earlier build of this version. Besides the menu change, only a log line, the version number and dates differ. In these seven languages, the 14 commands that read or change outputs, inputs, sends and returns, or inspect the session, ran again on the release file: 12 compared with Logic, 2 checked by their reply.",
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
