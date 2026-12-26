# Kavel Lyric & Birthday Video Storyboard Kit (JS + Python + Agent Skill)

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card.

This MIT-licensed toolkit provides a zero-dependency JavaScript & Python LRC-to-SRT parser, beat-synced scene prompt builder, Agent Skill (`SKILL.md`), and interactive browser workbench built for [Kavel](https://www.kavel.ai/).

## Interactive Browser Workbench

Launch the live LRC-to-SRT and Beat-Synced Storyboard Studio right in your browser:
https://codebyjj.github.io/kavel-lyric-birthday-studio-kit/

## Usage

### Node.js CLI
```bash
node bin/storyboard.mjs scenes
node bin/storyboard.mjs srt
npm test
```

### Python 3 SDK & Live Smoke Test
```bash
python3 -m unittest discover -s python -v
```

### Remote MCP Connection
```bash
claude mcp add --transport http kavel https://www.kavel.ai/api/mcp
```

## Links

- Official Studio: [Kavel](https://www.kavel.ai/)
- Birthday Video Studio: https://www.kavel.ai/video/ai-birthday-video-generator
- Lyric Video Studio: https://www.kavel.ai/video/lyric-video-generator
- Animate Photos: https://www.kavel.ai/video/animate-photos
- Remote MCP Endpoint: https://www.kavel.ai/api/mcp
- Machine-Readable Docs: https://www.kavel.ai/llms.txt
- Interactive LRC Studio: https://codebyjj.github.io/kavel-lyric-birthday-studio-kit/
- Companion Director MCP: https://github.com/CodeByJJ/kavel-video-director-mcp
- 2026 Video Matrix: https://github.com/CodeByJJ/best-ai-video-generators-2026
