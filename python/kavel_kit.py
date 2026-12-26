"""Zero-dependency Python 3 client & LRC storyboard helper for Kavel."""
import json
import re
import urllib.request

KAVEL_MCP_URL = "https://www.kavel.ai/api/mcp"
KAVEL_MODELS_URL = "https://www.kavel.ai/api/models"


def parse_lrc(text: str):
    cues = []
    pat = re.compile(r"^\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\](.*)$")
    for line in (text or "").splitlines():
        m = pat.match(line.strip())
        if not m:
            continue
        sec = int(m.group(1)) * 60 + int(m.group(2)) + (int(m.group(3).ljust(3, "0")) / 1000.0 if m.group(3) else 0.0)
        lyric = m.group(4).strip()
        if lyric:
            cues.append({"start_sec": round(sec, 3), "text": lyric})
    cues.sort(key=lambda x: x["start_sec"])
    return cues


def list_live_models(timeout: int = 12):
    req = urllib.request.Request(KAVEL_MODELS_URL, headers={"Accept": "application/json", "User-Agent": "kavel-kit/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    return data.get("data", {}).get("models", [])


def list_mcp_tools(timeout: int = 12):
    payload = json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/list", "params": {}}).encode("utf-8")
    req = urllib.request.Request(
        KAVEL_MCP_URL,
        data=payload,
        headers={
            "Content-Type": "application/json",
            "Accept": "application/json, text/event-stream",
            "User-Agent": "kavel-kit/1.0",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read().decode("utf-8")
    if raw.lstrip().startswith("data:"):
        for ln in raw.splitlines():
            if ln.startswith("data:"):
                return json.loads(ln[5:].strip()).get("result", {}).get("tools", [])
    return json.loads(raw).get("result", {}).get("tools", [])
