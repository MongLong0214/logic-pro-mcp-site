Source URL: https://github.com/MongLong0214/logic-pro-mcp/blob/v3.22.1/README.md
Source tag: v3.22.1
Source path: README.md
Source headings: Logic Pro MCP; Selected for Anthropic's Claude for Open Source program; At a Glance; Locales
Accessed UTC: 2026-12-22T06:15:31Z
Expiry policy: on-release-change
Original source SHA256: 0755006b06a719d2443a33aade4393e8ff88a4b8112194db9dba5b76e0a697ba
Original Git blob SHA: 7041b3608a3c4400b5788133b56b118e8848f64d
Snapshot note: taken from the published tag v3.22.1 (tag object 465c0daf40b1a984bdc8fe96114ebbd89063ee2c, commit b9a78f73f2e996eacbc463bbda6873227ef24da4).

Exact excerpts (selected, noncontiguous):
# Logic Pro MCP

A local [Model Context Protocol](https://modelcontextprotocol.io) server that lets an MCP client (Claude Code, Claude Desktop, Cursor, Codex, VS Code and others) drive Logic Pro on macOS: transport, tracks, mixer, MIDI, plug-ins, navigation, project lifecycle and audio-file analysis. It talks to the client over stdio, and every write is checked against what Logic reports back.

> ### 🏆 Selected for Anthropic's [Claude for Open Source](https://claude.com/contact-sales/claude-for-oss) program

> Logic Pro MCP has been **officially selected for Anthropic's Claude for Open Source program** — recognition from the makers of Claude that this project is open-source work worth supporting. This server is built with Claude, for Claude-powered agents — and is now officially supported by the program.


## Locales

The server tracks ten Logic UI languages: `en-US`, `ko-KR`, `ja-JP`, `de-DE`, `es-ES`, `fr-FR`, `it-IT`, `pt-BR`, `zh-CN`, `zh-TW`. UI-string matching lives in [docs/locale/ui-labels.json](docs/locale/ui-labels.json), the canon every locale-sensitive locator derives from. Each label records, per locale, whether it was `measured` from a live Logic window or `derived` from Apple's own string tables.

On Logic Pro 13.0, between 130 (`pt-BR`) and 178 (`ko-KR`) of the 284 labels are measured live in each locale; the rest are canon-derived labels: Apple's own string for that key, a strong signal but not a live observation. Track rename limits were measured in all ten locales (#1831). The roadmap ([docs/roadmap/README.md](docs/roadmap/README.md)) tracks per-feature locale campaigns.
