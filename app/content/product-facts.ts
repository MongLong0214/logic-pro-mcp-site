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
  changelogUrl: `${githubUrl}/blob/${tag}/CHANGELOG.md`,
  requirements: "macOS 14+ for the server. Logic Pro 13.0 is the declared current version; the supported floor is 12.0.1, on a best-effort basis. Desktop Logic Pro is the qualified variant; Logic Pro Creator Studio can be targeted, but control of it has not been qualified.",
  qualification: "On Logic Pro 13.0 (build 7801), 19 of 152 operations are live-qualified; the other 133 are not, and each is listed with its reason.",
  qualificationUrl: `${githubUrl}/blob/${tag}/docs/qualification/NOT_QUALIFIED_ON_LOGIC13.md`,
  locales: `The server tracks ten Logic UI languages. On Logic Pro 13.0, between 130 (pt-BR) and 178 (ko-KR) of the 284 labels in ${tag} are measured live in each language; the rest are derived from Apple's own strings. That is label coverage, not cross-locale qualification.`,
  installCommand: [
    "brew tap MongLong0214/logic-pro-mcp https://github.com/MongLong0214/logic-pro-mcp",
    "brew trust monglong0214/logic-pro-mcp",
    "brew install logic-pro-mcp",
  ].join("\n"),
  claudeCodeCommand: "claude mcp add --transport stdio --scope user logic-pro -- LogicProMCP",
  permissionCommand: "LogicProMCP --check-permissions",
} as const;

export const doctorCommand = (client: "claude-code" | "claude-desktop" | "cursor" | "vscode") =>
  `LogicProMCP doctor --profile core --client ${client}`;
