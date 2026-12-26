import unittest
from kavel_kit import parse_lrc, list_live_models, list_mcp_tools


class TestKavelKit(unittest.TestCase):
    def test_parse_lrc(self):
        sample = "[00:00.50]Happy birthday to you\n[00:04.20]Candles glow in the room\n"
        cues = parse_lrc(sample)
        self.assertEqual(len(cues), 2)
        self.assertAlmostEqual(cues[0]["start_sec"], 0.5)
        self.assertEqual(cues[1]["text"], "Candles glow in the room")

    def test_live_models_and_mcp(self):
        models = list_live_models()
        self.assertGreaterEqual(len(models), 20)
        tools = list_mcp_tools()
        names = {t["name"] for t in tools}
        self.assertIn("generate_kavel_video", names)
        self.assertIn("generate_kavel_music", names)


if __name__ == "__main__":
    unittest.main()
