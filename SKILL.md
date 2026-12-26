---
name: kavel-lyric-birthday-studio
description: Convert LRC lyric files into SRT captions and beat-synced AI video storyboards for Kavel's hosted Streamable HTTP MCP server.
---

# Kavel Lyric & Occasion Storyboard Skill

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card.

## What This Skill Does

- Parses `.lrc` lyric timestamps into `.srt` subtitles and scene-by-scene shot prompts.
- Connects Claude Code, Cursor, Codex, and Python scripts to [Kavel](https://www.kavel.ai/) via `https://www.kavel.ai/api/mcp`.
- Pairs local timing prep with Kavel's browser studios (`https://www.kavel.ai/video/ai-birthday-video-generator`, `https://www.kavel.ai/video/lyric-video-generator`, `https://www.kavel.ai/video/animate-photos`).

## Setup

```bash
claude mcp add --transport http kavel https://www.kavel.ai/api/mcp
```
