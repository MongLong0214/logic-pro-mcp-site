Source URL: https://github.com/MongLong0214/logic-pro-mcp/blob/v3.24.0/README.md
Source tag: v3.24.0
Source path: README.md
Source headings: Logic Pro MCP; Selected for Anthropic's Claude for Open Source program; At a Glance; Locales; Live qualification on Logic Pro 13.0.1; Known limitations
Accessed UTC: 2026-12-31T09:20:58Z
Expiry policy: on-release-change
Original source SHA256: be01ad3e2c9097e734a33c4bb17a2c8f35b907a38e03ee106079ab96bc3f91ac
Original Git blob SHA: 394cd4c4c65308333ccf552a080b436ed0d2b6de
Snapshot note: taken from commit 6a96e3e54cffe2b0aad5798ded4a906f2ca38e0d for v3.24.0.

Exact excerpts (selected, noncontiguous):
# Logic Pro MCP

A local [Model Context Protocol](https://modelcontextprotocol.io) server that lets an MCP client (Claude Code, Claude Desktop, Cursor, Codex, VS Code and others) drive Logic Pro on macOS: transport, tracks, mixer, MIDI, plug-ins, navigation, project lifecycle and audio-file analysis. It talks to the client over stdio, and every write is checked against what Logic reports back.


> ### 🏆 Selected for Anthropic's [Claude for Open Source](https://claude.com/contact-sales/claude-for-oss) program
> Logic Pro MCP has been **officially selected for Anthropic's Claude for Open Source program** — recognition from the makers of Claude that this project is open-source work worth supporting. This server is built with Claude, for Claude-powered agents — and is now officially supported by the program.

## At a Glance

| Logic Pro | Desktop Logic Pro (`com.apple.logic10`). The current version is declared once, in `AXLocalePolicy.currentLogicVersion`, and `LogicProSupport.latestValidatedLogicVersion` is derived from it (Logic 13.0 build 7801 is what `docs/canon/MANIFEST.json` pins today); the supported floor is 12.0.1 (`minimumSupportedLogicVersion`), best effort. Logic Pro Creator Studio (`com.apple.mobilelogic`) is supported; not yet qualified on a Creator Studio host (verification pending). We have no Creator Studio here: [help us test it](https://github.com/MongLong0214/logic-pro-mcp/issues/2048) |
| macOS | 14 or later (`Package.swift`: `.macOS(.v14)`) |
| Architecture | Release package is universal (`arm64` and `x86_64`, `LogicProMCP-macOS-universal.tar.gz`) |

### Live qualification on Logic Pro 13.0.1

The live gate credits an operation only if the real handler ran, an independent readback was compared, and (for a write) the restore was read back. On Logic Pro 13.0.1 (build 7801.111.1), 123 of the 164 operations are **not** qualified; nothing on that list is reported as qualified. The list, with the reason for each, is [docs/qualification/NOT_QUALIFIED_ON_LOGIC13.md](docs/qualification/NOT_QUALIFIED_ON_LOGIC13.md), generated from [docs/qualification/not-qualified-logic13.json](docs/qualification/not-qualified-logic13.json).

## Locales

The server tracks ten Logic UI languages: `en-US`, `ko-KR`, `ja-JP`, `de-DE`, `es-ES`, `fr-FR`, `it-IT`, `pt-BR`, `zh-CN`, `zh-TW`. UI-string matching lives in [docs/locale/ui-labels.json](docs/locale/ui-labels.json), the canon every locale-sensitive locator derives from. Each label records, per locale, whether it was `measured` from a live Logic window or `derived` from Apple's own string tables.

Of the 378 labels, one has a measurement on the declared build in each of English, Korean and German. Earlier observations remain tied to their recorded builds. Track rename limits were measured in all ten locales (#1831). The roadmap ([docs/roadmap/README.md](docs/roadmap/README.md)) tracks per-feature locale campaigns.

## Known limitations

- Operations on the Logic 13.0 not-qualified list above still need qualification evidence.
- Logic 12.2+ does not accept the legacy Key Commands `.plist` import, so Key Commands mapped operations stay `unattended_unavailable`.
- `system.setup_arm_key` refuses for `it-IT`, `pt-BR` and `zh-TW` until their Key Commands spelling is proven.
- Logic Pro Creator Studio is in the qualification matrix but not yet qualified: its axes report `not_qualified` until a Creator Studio host runs qualification. If you have it, a 20-minute test run helps: [#2048](https://github.com/MongLong0214/logic-pro-mcp/issues/2048).
