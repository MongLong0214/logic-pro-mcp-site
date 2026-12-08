Source URL: https://github.com/MongLong0214/logic-pro-mcp/blob/v3.20.3/README.md
Source tag: v3.20.3
Source path: README.md
Source headings: Logic Pro MCP; Selected for Anthropic's Claude for Open Source program; At a Glance; Locales
Accessed UTC: 2026-12-08T05:15:43Z
Expiry policy: on-release-change
Original source SHA256: 3920f28224322e97ab07f62b7d91904825a386459d7a35f4a40ec18c60ca9d45
Original Git blob SHA: faa7371b328815d6f0ee37ad890ed79762037423
Snapshot note: taken from the published tag v3.20.3 (tag object 8e23a2c8f07134b023aacaec1282588efe25e36d, commit fdef48e18b730cc217ac4e1aa8039f85b7368ddb).

Exact excerpts (selected, noncontiguous):
# Logic Pro MCP

A local [Model Context Protocol](https://modelcontextprotocol.io) server that lets an MCP client (Claude Code, Cursor, Codex, VS Code and others) drive Logic Pro on macOS: transport, tracks, mixer, MIDI, plug-ins, navigation, project lifecycle and audio-file analysis. It talks to the client over stdio, and every write is checked against what Logic reports back.

> ### 🏆 Selected for Anthropic's [Claude for Open Source](https://claude.com/contact-sales/claude-for-oss) program

> Logic Pro MCP has been **officially selected for Anthropic's Claude for Open Source program** — recognition from the makers of Claude that this project is open-source work worth supporting. This server is built with Claude, for Claude-powered agents — and is now officially supported by the program.

| Surface | All 10 tools, 19 resources, 12 templates; 138 registered operations |

## Locales

The server tracks ten Logic UI languages: `en-US`, `ko-KR`, `ja-JP`, `de-DE`, `es-ES`, `fr-FR`, `it-IT`, `pt-BR`, `zh-CN`, `zh-TW`. UI-string matching lives in [docs/locale/ui-labels.json](docs/locale/ui-labels.json), the canon every locale-sensitive locator derives from. Each label records, per locale, whether it was `measured` from a live Logic window or `derived` from Apple's own string tables.

Live measurement on Logic Pro 13.0 is in progress (PR #1590 adds the Logic version axis and `ko-KR`). Until it lands, the committed live evidence on 13.0 is bounded read-only `ko-KR` evidence, and the other locales currently rely on canon-derived labels: Apple's own string for that key, a strong signal but not a live observation. The roadmap ([docs/roadmap/README.md](docs/roadmap/README.md)) tracks per-feature locale campaigns.
