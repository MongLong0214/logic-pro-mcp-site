import { githubUrl, siteUrl } from "../site-config";
import { productFacts } from "../content/product-facts";

const release = productFacts.release;

const content = `# Logic Pro MCP

> Open-source local Model Context Protocol server for Claude, Cursor, VS Code, and custom AI agents to compose, control, inspect, and verify work in Logic Pro.

Canonical site: [Logic Pro MCP](${siteUrl})
Source repository: [MongLong0214/logic-pro-mcp](${githubUrl})
Published release: [v${productFacts.version}](${githubUrl}/releases/tag/v${productFacts.version})
License: MIT
Platform: ${productFacts.requirements}
Qualification: ${productFacts.qualification}
Released: ${release.releaseDate}

## Distribution state (as of ${release.factsAsOf})

${release.distribution.github}
${release.distribution.packageManagers}
${release.distribution.getToday}
${release.clientNote}

## What changed in ${productFacts.version} (${release.measurementScope})

${release.changes.map((change) => `- ${change}`).join("\n")}

${release.knownLimits}

## Install

Homebrew installs 3.19.0 until 3.20.1 is published; see the distribution state above.

brew tap MongLong0214/logic-pro-mcp https://github.com/MongLong0214/logic-pro-mcp
brew trust monglong0214/logic-pro-mcp
brew install logic-pro-mcp

Register with Claude Code:

${productFacts.claudeCodeCommand}

Verify readiness:

LogicProMCP doctor --profile core --client claude-code

## Installation guides

- [Claude Code](${siteUrl}/install/claude-code)
- [Claude Desktop (not a supported client)](${siteUrl}/install/claude-desktop)
- [Cursor](${siteUrl}/install/cursor)
- [VS Code](${siteUrl}/install/vscode)

## Evidence-backed workflows

- [Product guide](${siteUrl}/guides/logic-pro-mcp)
- [Control Logic Pro with Claude](${siteUrl}/guides/control-logic-pro-with-claude)
- [Compose MIDI](${siteUrl}/use-cases/compose-midi)
- [Mixer automation](${siteUrl}/use-cases/mixer-automation)
- [Batch export](${siteUrl}/use-cases/batch-export)

## Primary documentation

- [Setup](${productFacts.setupUrl})
- [API](${productFacts.apiUrl})
- [Troubleshooting](${githubUrl}/blob/v${productFacts.version}/docs/TROUBLESHOOTING.md)
- [Security](${productFacts.securityUrl})

Logic Pro MCP is an independent open-source project. Logic Pro is a trademark of Apple Inc.; no affiliation or endorsement is implied.
`;

export function GET() {
  return new Response(content, {
    headers: {
      "Cache-Control": "public, max-age=3600",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
