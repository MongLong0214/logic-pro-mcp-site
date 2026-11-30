Source URL: https://github.com/MongLong0214/logic-pro-mcp/blob/v3.20.1/README.md
Source tag: v3.20.1
Source path: README.md
Source headings: Logic Pro MCP; Selected for Anthropic's Claude for Open Source program; At a Glance; Locales
Accessed UTC: 2026-11-30T08:25:25Z
Expiry policy: on-release-change
Original source SHA256: 37167de2fd9cdb9ae8e7cf4f280a7eeab300c0310788697a59f015cb2a144634
Original Git blob SHA: f080c1c69e3744015648fc54ce429fcb4736b3ea
Snapshot note: taken from the published tag v3.20.1 (tag object ec914433254e9e1ddae035d0fb1444fa1f5064ba, commit 8b67da8065011a9507a82f855be995d2a7f7ec2e).

Exact excerpts (selected, noncontiguous):
# Logic Pro MCP

A local [Model Context Protocol](https://modelcontextprotocol.io) server that lets an MCP client (Claude Code, Cursor, Codex, VS Code and others) drive Logic Pro on macOS: transport, tracks, mixer, MIDI, plug-ins, navigation, project lifecycle and audio-file analysis. It talks to the client over stdio, and every write is checked against what Logic reports back.

> ### 🏆 Selected for Anthropic's [Claude for Open Source](https://claude.com/contact-sales/claude-for-oss) program

> Logic Pro MCP has been **officially selected for Anthropic's Claude for Open Source program** — recognition from the makers of Claude that this project is open-source work worth supporting. This server is built with Claude, for Claude-powered agents — and is now officially supported by the program.

| Surface | All 10 tools, 19 resources, 12 templates; 138 registered operations |

## Locales

The server tracks ten Logic UI languages: `en-US`, `ko-KR`, `ja-JP`, `de-DE`, `es-ES`, `fr-FR`, `it-IT`, `pt-BR`, `zh-CN`, `zh-TW`. UI-string matching lives in [docs/locale/ui-labels.json](docs/locale/ui-labels.json), the canon every locale-sensitive locator derives from. Each label records, per locale, whether it was `measured` from a live Logic window or `derived` from Apple's own string tables.

Live measurement on Logic Pro 13.0 is in progress (PR #1590 adds the Logic version axis and `ko-KR`). Until it lands, the committed live evidence on 13.0 is bounded read-only `ko-KR` evidence, and the other locales currently rely on canon-derived labels: Apple's own string for that key, a strong signal but not a live observation. The roadmap ([docs/roadmap/README.md](docs/roadmap/README.md)) tracks per-feature locale campaigns.
