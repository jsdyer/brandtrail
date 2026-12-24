import json,unittest
from pathlib import Path

class Evidence(unittest.TestCase):
    def test_edition(self):
        path=Path('web/data')
        self.assertEqual(json.loads(Path('config/edition.json').read_text())['reviewed'],'2026-12-23')
        import datetime
        rows=json.loads((path/'events.json').read_text())
        self.assertEqual(len(rows),27)
        self.assertEqual(len({x['id'] for x in rows}),len(rows))
        for x in rows:
            datetime.date.fromisoformat(x['date']+('-01' if len(x['date'])==7 else ''))
            self.assertTrue(x['url'].startswith('https://'))
            self.assertIn(x['kind'],['Combination','Acquisition','Merger','Rename'])
            self.assertNotEqual(x['from'],x['to'])
