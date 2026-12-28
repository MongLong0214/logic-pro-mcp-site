import { pageRecords, type RoutePath } from "./page-records.ts";
import { productFacts } from "./product-facts.ts";

export type ClaimSurface = "ui" | "metadata" | "jsonld" | "llms";
export type ClaimEvidence = Readonly<{
  key: string;
  subject: string;
  value: string;
  exactText: string;
  sourceExcerpt: string;
  sourceType: "tagged-source" | "release-notes" | "official-client-doc";
  sourceUrl: string;
  sourceRef: string;
  sourceHeading: string;
  evidenceFile: `docs/evidence/${string}.txt`;
  sourceSha256: string;
  accessedAt: string;
  expiryPolicy: "on-release-change" | "90-days";
  expiresAt: string | null;
  surfaces: readonly ClaimSurface[];
  routes: readonly string[];
  scope: string;
  limitation: string;
  owner: "MongLong0214";
}>;

type EvidenceSource = Pick<ClaimEvidence,
  "sourceType" | "sourceUrl" | "sourceRef" | "sourceHeading" | "evidenceFile" |
  "sourceSha256" | "accessedAt" | "expiryPolicy" | "expiresAt" | "sourceExcerpt"
>;

const accessedAt = "2026-10-24T19:37:10Z";
// Product-doc snapshots are re-taken on every release change; client docs keep their 90-day window.
const productAccessedAt = "2026-12-28T00:45:21Z";
const taggedSetup = {
  sourceType: "tagged-source",
  sourceUrl: productFacts.setupUrl,
  sourceRef: `v${productFacts.version}:docs/SETUP.md#Install`,
  sourceHeading: "Install",
  evidenceFile: `docs/evidence/product-setup-v${productFacts.version}.txt`,
  sourceSha256: "df4d95524560c021680031deb0e0be70ef3f5ca4234ed259a19bf79d945e3c53",
  accessedAt: productAccessedAt,
  expiryPolicy: "on-release-change",
  expiresAt: null,
  sourceExcerpt: "brew install logic-pro-mcp",
} as const satisfies EvidenceSource;
const taggedApi = {
  sourceType: "tagged-source", sourceUrl: productFacts.apiUrl,
  sourceRef: `v${productFacts.version}:docs/API.md#logic_midi`, sourceHeading: "logic_midi",
  evidenceFile: `docs/evidence/product-api-v${productFacts.version}.txt`,
  sourceSha256: "24a5ee6c93d33d203296193361ac0744d4aae25bddbfc080a56bad5ddc99e75f",
  accessedAt: productAccessedAt, expiryPolicy: "on-release-change", expiresAt: null,
  sourceExcerpt: "Send-only success responses return an Honest Contract State B JSON envelope because CoreMIDI/MMC writes have no deterministic readback:",
} as const satisfies EvidenceSource;
const taggedSecurity = {
  sourceType: "tagged-source", sourceUrl: productFacts.securityUrl,
  sourceRef: `v${productFacts.version}:SECURITY.md#Verified-plugin-apply-back-gate`, sourceHeading: "Verified plugin apply-back gate",
  evidenceFile: `docs/evidence/product-security-v${productFacts.version}.txt`,
  sourceSha256: "2795a82c34c3ef4b1c40df65f4eb15640cdc0201e67026583219dde1c06f8aaa",
  accessedAt: productAccessedAt, expiryPolicy: "on-release-change", expiresAt: null,
  sourceExcerpt: "State A is emitted only after post-write inventory readback observes the requested plugin at the requested slot.",
} as const satisfies EvidenceSource;
const taggedReadme = {
  sourceType: "tagged-source", sourceUrl: productFacts.readmeUrl,
  sourceRef: `v${productFacts.version}:README.md#logic-pro-mcp`,
  sourceHeading: "Logic Pro MCP",
  evidenceFile: `docs/evidence/product-readme-v${productFacts.version}.txt`,
  sourceSha256: "c098b83dd160809b7917e0ae31363a058e46112de22d7b5336f75b9b0e720c1e",
  accessedAt: productAccessedAt, expiryPolicy: "on-release-change", expiresAt: null,
  sourceExcerpt: "A local [Model Context Protocol](https://modelcontextprotocol.io) server that lets an MCP client",
} as const satisfies EvidenceSource;

const taggedQualification = {
  sourceType: "tagged-source", sourceUrl: productFacts.qualificationUrl,
  sourceRef: `v${productFacts.version}:docs/qualification/NOT_QUALIFIED_ON_LOGIC13.md#Operations-not-qualified-on-Logic-Pro-13-0-1-7801-111-1`,
  sourceHeading: "Operations not qualified on Logic Pro 13.0.1 (7801.111.1)",
  evidenceFile: `docs/evidence/product-qualification-v${productFacts.version}.txt`,
  sourceSha256: "5e6e5def74fee9f582988c981f06010f16eda0707ffbcc5799de341d2328403c",
  accessedAt: productAccessedAt, expiryPolicy: "on-release-change", expiresAt: null,
  sourceExcerpt: "Listed operations: 121",
} as const satisfies EvidenceSource;

function releaseSource(sourceHeading: string, sourceExcerpt: string, version = productFacts.version): EvidenceSource {
  const previous = ({ "3.23.0": ["e2b25b04bc90f6f58587f2c23396db824db900537c5647497560d574cb40aed6", "2026-12-26T08:39:04Z"], "3.23.1": ["7224ed49e4d0025aad2c39fda2640f80d65e0650069c7669270ffe10640fc926", "2026-12-27T04:28:45Z"] } as Record<string, readonly [string, string]>)[version];
  const sourceUrl = `${productFacts.githubUrl}/releases/tag/v${version}`;
  return {
    sourceType: "release-notes", sourceUrl, sourceHeading, sourceExcerpt,
    sourceRef: `${sourceUrl}#${sourceHeading.toLowerCase().replaceAll(",", "").replaceAll(" ", "-")}`,
    evidenceFile: `docs/evidence/product-release-v${version}.txt`,
    // The patch snapshot pins all bytes except the independently checked binary digest.
    sourceSha256: previous?.[0] ?? "ab7fc4ba12d2a3a392366b9c0a1129c558106a0198f5ca2a860ab846c3b84d2a",
    accessedAt: previous?.[1] ?? productAccessedAt, expiryPolicy: "on-release-change", expiresAt: null,
  };
}

const taggedProject = {
  ...taggedApi, sourceRef: `v${productFacts.version}:docs/API.md#logic_project`, sourceHeading: "logic_project",
  sourceExcerpt: "Stems go into a new folder there, `<project> stems`; the answer names it.",
} as const;

const officialSources = {
  "claude-code": {
    sourceType: "official-client-doc", sourceUrl: "https://code.claude.com/docs/en/mcp",
    sourceRef: "https://code.claude.com/docs/en/mcp#option-3-add-a-local-stdio-server", sourceHeading: "Option 3: Add a local stdio server",
    evidenceFile: "docs/evidence/official-claude-code-2026-10-24.txt", sourceSha256: "0f386d32a1b698cd2c008a8d1510e715bd39b6d483d685c0b85a56dcc9765a37",
    accessedAt, expiryPolicy: "90-days", expiresAt: "2027-01-22T19:37:10Z",
    sourceExcerpt: "claude mcp add [options] <name> -- <command> [args...]",
  },
  "claude-desktop": {
    sourceType: "official-client-doc", sourceUrl: "https://modelcontextprotocol.io/docs/develop/connect-local-servers",
    sourceRef: "https://modelcontextprotocol.io/docs/develop/connect-local-servers#restart-claude-desktop", sourceHeading: "Restart Claude Desktop",
    evidenceFile: "docs/evidence/official-claude-desktop-2026-10-24.txt", sourceSha256: "3c5213fa5a7f1a17eb3cc79e9495abfffc4cebb08764879c9cc471867ab8574e",
    accessedAt, expiryPolicy: "90-days", expiresAt: "2027-01-22T19:37:10Z",
    sourceExcerpt: "completely quit Claude Desktop and restart it.",
  },
  cursor: {
    sourceType: "official-client-doc", sourceUrl: "https://cursor.com/docs/mcp",
    sourceRef: "https://cursor.com/docs/mcp#configuration-locations", sourceHeading: "Configuration locations",
    evidenceFile: "docs/evidence/official-cursor-2026-10-24.txt", sourceSha256: "43721b45b2111107d6231e01cb78f1cf58bd9ac32c1915910f9874a6e77368b8",
    accessedAt, expiryPolicy: "90-days", expiresAt: "2027-01-22T19:37:10Z",
    sourceExcerpt: "Create `.cursor/mcp.json` in your project for project-specific tools.",
  },
  vscode: {
    sourceType: "official-client-doc", sourceUrl: "https://code.visualstudio.com/docs/agents/reference/mcp-configuration",
    sourceRef: "https://code.visualstudio.com/docs/agents/reference/mcp-configuration#commands", sourceHeading: "Commands",
    evidenceFile: "docs/evidence/official-vscode-2026-10-24.txt", sourceSha256: "9d2b9fe3259bba8947ddebd640151b79d17f07b00258aeee8cae93a70c9495ed",
    accessedAt, expiryPolicy: "90-days", expiresAt: "2027-01-22T19:37:10Z",
    sourceExcerpt: "MCP: Open User Configuration",
  },
} as const satisfies Record<"claude-code" | "claude-desktop" | "cursor" | "vscode", EvidenceSource>;

function claim(input: Readonly<{
  key: string; subject: string; exactText: string; source: EvidenceSource;
  surfaces: readonly ClaimSurface[]; routes: readonly string[]; scope: string; limitation: string;
}>): ClaimEvidence {
  return { ...input.source, key: input.key, subject: input.subject, value: input.exactText,
    exactText: input.exactText, surfaces: input.surfaces, routes: input.routes,
    scope: input.scope, limitation: input.limitation, owner: "MongLong0214" };
}

export function installClaimKey(path: RoutePath, field: "lead" | "success" | "boundary" | `prerequisite.${number}` | `step.${number}.text` | `step.${number}.command`): string {
  return `install.${path.split("/").at(-1)}.${field}`;
}

export function pageClaimKey(path: RoutePath, field: "title" | "description" | "h1" | "lead" | "success" | "boundary" | `prerequisite.${number}` | `step.${number}.name` | `step.${number}.text`): string {
  return `page.${path.slice(1).replaceAll("/", ".")}.${field}`;
}

function contentSource(path: RoutePath): EvidenceSource {
  if (path === "/guides/logic-pro-mcp") return taggedReadme;
  if (path === "/use-cases/batch-export") return taggedProject;
  if (path === "/use-cases/mixer-automation") return {
    ...taggedApi, sourceRef: `v${productFacts.version}:docs/API.md#logic_plugins`, sourceHeading: "logic_plugins",
    sourceExcerpt: "`logic_mixer.set_plugin_param` always refuses: it could not say which parameter it moved. Use `logic_plugins.set_param_verified`.",
  };
  if (path === "/guides/control-logic-pro-with-claude") return taggedSecurity;
  return taggedApi;
}

const identityClaims = Object.values(pageRecords).flatMap((record) => {
  const source = record.kind === "install" ? officialSources[record.client] : taggedReadme;
  return [
    claim({ key: pageClaimKey(record.path, "title"), subject: `${record.path}.title`, exactText: record.title, source, surfaces: ["metadata", "jsonld"], routes: [record.path], scope: "page identity", limitation: record.boundary }),
    claim({ key: pageClaimKey(record.path, "description"), subject: `${record.path}.description`, exactText: record.description, source, surfaces: ["metadata", "jsonld"], routes: [record.path], scope: "page summary", limitation: record.boundary }),
    claim({ key: pageClaimKey(record.path, "h1"), subject: `${record.path}.h1`, exactText: record.h1, source, surfaces: record.kind === "install" ? ["ui", "jsonld"] : ["ui"], routes: [record.path], scope: "page heading", limitation: record.boundary }),
  ];
});

const installClaims = Object.values(pageRecords).flatMap((record): readonly ClaimEvidence[] => {
  if (record.kind !== "install") return [];
  const source = officialSources[record.client];
  const textClaims = [
    claim({ key: installClaimKey(record.path, "lead"), subject: `${record.client}.lead`, exactText: record.lead, source, surfaces: ["ui"], routes: [record.path], scope: `${record.client} workflow`, limitation: record.boundary }),
    ...record.prerequisites.map((text, index) => claim({ key: installClaimKey(record.path, `prerequisite.${index}`), subject: `${record.client}.prerequisite.${index}`, exactText: text, source: index === 0 ? taggedSetup : source, surfaces: ["ui"], routes: [record.path], scope: `${record.client} prerequisites`, limitation: record.boundary })),
    ...record.steps.flatMap((step, index) => [
      claim({ key: pageClaimKey(record.path, `step.${index}.name`), subject: `${record.client}.step.${index}.name`, exactText: step.name, source: index === 0 ? taggedSetup : source, surfaces: ["ui", "jsonld"], routes: [record.path], scope: `${record.client} workflow step ${index + 1}`, limitation: record.boundary }),
      claim({ key: installClaimKey(record.path, `step.${index}.text`), subject: `${record.client}.step.${index}.text`, exactText: step.text, source: index === 0 || step.text.includes("Accessibility") || step.text.includes("permissions") ? taggedSetup : source, surfaces: ["ui", "jsonld"], routes: [record.path], scope: `${record.client} workflow step ${index + 1}`, limitation: record.boundary }),
      ...("command" in step && step.command ? [claim({ key: installClaimKey(record.path, `step.${index}.command`), subject: `${record.client}.step.${index}.command`, exactText: step.command, source: index === 0 || step.command.includes("--check-permissions") || step.command.includes("doctor") ? taggedSetup : source, surfaces: ["ui"], routes: [record.path], scope: `${record.client} command step ${index + 1}`, limitation: record.boundary })] : []),
    ]),
    claim({ key: installClaimKey(record.path, "success"), subject: `${record.client}.success`, exactText: record.success, source, surfaces: ["ui"], routes: [record.path], scope: `${record.client} observable success`, limitation: record.boundary }),
    claim({ key: installClaimKey(record.path, "boundary"), subject: `${record.client}.boundary`, exactText: record.boundary, source, surfaces: ["ui"], routes: [record.path], scope: `${record.client} boundary`, limitation: record.boundary }),
  ];
  return textClaims;
});

const workflowClaims = Object.values(pageRecords).flatMap((record): readonly ClaimEvidence[] => {
  if (record.kind === "install") return [];
  const source = contentSource(record.path);
  return [
    claim({ key: pageClaimKey(record.path, "lead"), subject: `${record.path}.lead`, exactText: record.lead, source, surfaces: ["ui"], routes: [record.path], scope: "workflow overview", limitation: record.boundary }),
    ...record.prerequisites.map((text, index) => claim({ key: pageClaimKey(record.path, `prerequisite.${index}`), subject: `${record.path}.prerequisite.${index}`, exactText: text, source: index === 0 ? taggedSetup : source, surfaces: ["ui"], routes: [record.path], scope: "workflow prerequisite", limitation: record.boundary })),
    ...record.steps.flatMap((step, index) => [
      claim({ key: pageClaimKey(record.path, `step.${index}.name`), subject: `${record.path}.step.${index}.name`, exactText: step.name, source, surfaces: ["ui"], routes: [record.path], scope: "workflow step", limitation: record.boundary }),
      claim({ key: pageClaimKey(record.path, `step.${index}.text`), subject: `${record.path}.step.${index}.text`, exactText: step.text, source, surfaces: ["ui"], routes: [record.path], scope: "workflow step", limitation: record.boundary }),
    ]),
    claim({ key: pageClaimKey(record.path, "success"), subject: `${record.path}.success`, exactText: record.success, source, surfaces: ["ui"], routes: [record.path], scope: "observable success", limitation: record.boundary }),
    claim({ key: pageClaimKey(record.path, "boundary"), subject: `${record.path}.boundary`, exactText: record.boundary, source, surfaces: ["ui"], routes: [record.path], scope: "workflow limitation", limitation: record.boundary }),
  ];
});

const release = productFacts.release;
const languageCheck = releaseSource("How it was checked", "Verified on: Logic Pro 13.0.1 (7801.111.1), macOS 26.3 (25D125), one Mac, in one language.");
const mixerLimit = releaseSource("What happens now", "Two tracks that share one channel cannot be edited one at a time.");
const fixSource = releaseSource("What happens now", "`select` moves the selection through the Mixer, with or without a control surface");
const affectedSource = releaseSource("What went wrong", "Logic 13.0.1 no longer moves the track selection when the assistant asks for it in the way 3.23.1 did.");
const scopeSource = releaseSource("How it was checked", "Not verified: Logic Pro 13.0 and earlier with this version");
const earlierSource = releaseSource("What happens now", "The edit is made and checked in a copy beside your project.", "3.23.1");
const changeSources = [
  "Preview names, colours and stacks", "Edit part of a MIDI region", "Read saved Flex Pitch notes",
  "Resume an interrupted stem export", "With several tracks selected", "check the finished MIDI file",
  "The old 0–1 values are refused.", "The old `set_plugin_param` command is disabled.",
].map((excerpt, index) => releaseSource(index < 4 ? "What you can do now" : index < 6 ? "Fixed" : "Changes to existing commands", excerpt, "3.23.0"));

const coreClaims = [
  claim({ key: "requirements", subject: "runtime.requirements", exactText: productFacts.requirements, source: { ...taggedSetup, sourceRef: `v${productFacts.version}:docs/SETUP.md#Requirements`, sourceHeading: "Requirements", sourceExcerpt: "works down to the 12.0.1 floor on a best-effort basis" }, surfaces: ["ui", "llms"], routes: ["/guides/logic-pro-mcp", "/llms.txt"], scope: "installation", limitation: "Logic Pro versions below the declared current 13.0 are best-effort, down to the 12.0.1 floor." }),
  claim({ key: "homebrew-install", subject: "install.homebrew.command", exactText: "brew install logic-pro-mcp", source: taggedSetup, surfaces: ["ui", "llms"], routes: ["/", "/llms.txt"], scope: "installation", limitation: "Homebrew 6 requires explicit trust for third-party taps." }),
  claim({ key: "claude-code-register", subject: "client.claude-code.registration", exactText: productFacts.claudeCodeCommand, source: officialSources["claude-code"], surfaces: ["ui", "llms"], routes: ["/install/claude-code", "/llms.txt"], scope: "Claude Code registration", limitation: "Options precede the server name; -- separates the executable." }),
  claim({ key: "midi-send-only", subject: "logic_midi.send-only.outcome", exactText: "send-only operations report State B with the no-readback reason.", source: taggedApi, surfaces: ["ui"], routes: ["/use-cases/compose-midi"], scope: "logic_midi", limitation: "A successful send is not proof that a region or audible result exists." }),
  claim({ key: "plugin-applyback", subject: "logic_plugins.state-a", exactText: "The verified response reports the expected project, target slot or parameter, and matching post-write observation.", source: taggedSecurity, surfaces: ["ui"], routes: ["/use-cases/mixer-automation"], scope: "logic_plugins", limitation: "Only supported stock-plugin parameters can produce verified writes." }),
  claim({ key: "logic13-qualification", subject: "logic13.qualification", exactText: productFacts.qualification, source: taggedQualification, surfaces: ["ui", "llms"], routes: ["/", "/llms.txt"], scope: "Logic Pro 13.0 live qualification", limitation: "The tagged README’s qualification section gives 121 of 160 as unqualified. Its table and subsequent 17-operation list disagree with that count." }),
  claim({ key: "locale-measurement", subject: "locales.measurement", exactText: productFacts.locales, source: languageCheck, surfaces: ["ui", "llms"], routes: ["/", "/llms.txt", "/llms-full.txt"], scope: "Logic Pro 13.0 language checks", limitation: release.measurementScope }),
  claim({ key: "binary-sha256", subject: "release.binary.sha256", exactText: release.binarySha256, source: releaseSource("How it was checked", release.binarySha256), surfaces: ["ui", "llms"], routes: ["/", "/llms.txt", "/llms-full.txt"], scope: "LogicProMCP executable", limitation: "The installer requires the separate archive checksum." }),
  ...[release, release.ko].flatMap((notes, index) => [
    { key: "fix", exactText: notes.fix, source: fixSource },
    { key: "affected", exactText: notes.affected, source: affectedSource },
    { key: "earlier", exactText: notes.earlier, source: earlierSource },
    { key: "scope", exactText: notes.measurementScope, source: scopeSource },
    ...notes.changes.map((exactText, i) => ({ key: `change-${i}`, exactText, source: changeSources[i] })),
    { key: "limits", exactText: notes.knownLimits, source: mixerLimit },
  ].map(({ key, exactText, source }) => claim({
    key: `release-${index ? "ko-" : ""}${key}`, subject: `release.${index ? "ko" : "en"}.${key}`, exactText, source,
    surfaces: ["ui", "llms"], routes: ["/", "/llms.txt", "/llms-full.txt"], scope: index ? "Korean release notes" : "English release notes", limitation: release.measurementScope,
  }))),
  claim({ key: "release-ko-locales", subject: "release.ko.locales", exactText: release.ko.locales, source: languageCheck, surfaces: ["ui"], routes: ["/"], scope: "Korean release notes", limitation: release.measurementScope }),
  claim({ key: "macos-permissions", subject: "installation.permissions", exactText: productFacts.permissionGuide, source: { ...taggedSetup, sourceRef: `v${productFacts.version}:docs/SETUP.md#macos-permissions`, sourceHeading: "macOS Permissions", sourceExcerpt: "It is the client app when the client lets the server inherit responsibility, and the LogicProMCP binary itself when the client disclaims it" }, surfaces: ["ui", "llms"], routes: ["/", "/llms-full.txt"], scope: "macOS permissions", limitation: "Check the principal from the affected client." }),
  claim({ key: "binaries-unsigned", subject: "release.signing", exactText: "Release binaries are signed with the project certificate under a fixed identifier but not notarized by Apple.", source: { ...taggedSecurity, sourceRef: `v${productFacts.version}:SECURITY.md#Deployment-security`, sourceHeading: "Deployment security", sourceExcerpt: "new versioned `Cellar` folder, needs a new grant. It is not an Apple Developer ID signature and releases are not notarized:" }, surfaces: ["ui"], routes: ["/guides/logic-pro-mcp"], scope: "installation", limitation: "Grants depend on the TCC principal and binary path." }),
  claim({ key: "oss-program", subject: "program.claude-for-open-source", exactText: "Officially selected for Anthropic's Claude for Open Source program.", source: { ...taggedReadme, sourceRef: `v${productFacts.version}:README.md#selected-for-anthropic-s-claude-for-open-source-program`, sourceHeading: "Selected for Anthropic's Claude for Open Source program", sourceExcerpt: "Logic Pro MCP has been **officially selected for Anthropic's Claude for Open Source program**" }, surfaces: ["ui"], routes: ["/"], scope: "project recognition", limitation: "Program selection recognizes the open-source project; it is not an Apple or Logic Pro endorsement." }),
  claim({ key: "bounce-boundary", subject: "logic_project.bounce.success", exactText: pageRecords["/use-cases/batch-export"].success, source: taggedProject, surfaces: ["ui"], routes: ["/use-cases/batch-export"], scope: "logic_project.bounce", limitation: pageRecords["/use-cases/batch-export"].boundary }),
] as const;

export const claimLedger = [...coreClaims, ...identityClaims, ...installClaims, ...workflowClaims] as const satisfies readonly ClaimEvidence[];

export const declaredMaterialClaims = {
  metadata: Object.fromEntries(Object.values(pageRecords).map((record) => [record.path, [pageClaimKey(record.path, "title"), pageClaimKey(record.path, "description")]])),
  jsonld: Object.fromEntries(Object.values(pageRecords).map((record) => [record.path, [pageClaimKey(record.path, "title"), pageClaimKey(record.path, "description"), ...(record.kind === "install" ? [pageClaimKey(record.path, "h1")] : [])]])),
  llms: { "/llms.txt": ["requirements", "homebrew-install", "claude-code-register"] },
} as const;
