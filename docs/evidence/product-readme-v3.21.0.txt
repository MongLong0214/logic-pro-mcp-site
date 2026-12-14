Source URL: https://github.com/MongLong0214/logic-pro-mcp/blob/v3.21.0/README.md
Source tag: v3.21.0
Source path: README.md
Source headings: Logic Pro MCP; Selected for Anthropic's Claude for Open Source program; At a Glance; Locales
Accessed UTC: 2026-12-14T10:54:06Z
Expiry policy: on-release-change
Original source SHA256: 87972668ba33e30e3c632f9149850cccb336cc889459f172079d60a13640a907
Original Git blob SHA: 890267756a7e6939511ea3e24db7e617e2411002
Snapshot note: taken from the published tag v3.21.0 (tag object 6efd8a948ccedc5698b2b09769a05a2be0c2f764, commit 0825cf209e01df1ec84f2589741342e7500ab4cf).

Exact excerpts (selected, noncontiguous):
# Logic Pro MCP

A local [Model Context Protocol](https://modelcontextprotocol.io) server that lets an MCP client (Claude Code, Claude Desktop, Cursor, Codex, VS Code and others) drive Logic Pro on macOS: transport, tracks, mixer, MIDI, plug-ins, navigation, project lifecycle and audio-file analysis. It talks to the client over stdio, and every write is checked against what Logic reports back.

> ### 🏆 Selected for Anthropic's [Claude for Open Source](https://claude.com/contact-sales/claude-for-oss) program

> Logic Pro MCP has been **officially selected for Anthropic's Claude for Open Source program** — recognition from the makers of Claude that this project is open-source work worth supporting. This server is built with Claude, for Claude-powered agents — and is now officially supported by the program.


## Locales

The server tracks ten Logic UI languages: `en-US`, `ko-KR`, `ja-JP`, `de-DE`, `es-ES`, `fr-FR`, `it-IT`, `pt-BR`, `zh-CN`, `zh-TW`. UI-string matching lives in [docs/locale/ui-labels.json](docs/locale/ui-labels.json), the canon every locale-sensitive locator derives from. Each label records, per locale, whether it was `measured` from a live Logic window or `derived` from Apple's own string tables.

Live measurement on Logic Pro 13.0 is in progress (PR #1590 adds the Logic version axis and `ko-KR`). Until it lands, the committed live evidence on 13.0 is bounded read-only `ko-KR` evidence, and the other locales currently rely on canon-derived labels: Apple's own string for that key, a strong signal but not a live observation. The roadmap ([docs/roadmap/README.md](docs/roadmap/README.md)) tracks per-feature locale campaigns.
