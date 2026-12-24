# Brand Trail

[Open Brand Trail](https://coolcode.ca/brandtrail/) · [Browse the data](web/data/)

Trace internet brands through renames, acquisitions and mergers with links to the original public records.

<!-- coolcode:guide -->
Compare WIND with Shaw. Follow the name change to Freedom Mobile and see why two different buyers appear on April 3, 2023. Open King for a chain of purchases involving Activision Blizzard and Microsoft. Each path ends at the last recorded event, which may predate a later change in ownership.
<!-- /coolcode:guide -->

## Explore the early web

[Compare GeoCities and Netscape](https://coolcode.ca/brandtrail/#record=geocities&vs=netscape), then open [AltaVista](https://coolcode.ca/brandtrail/#record=altavista) to see two separate purchases in 2003. The buyer selector groups the first step of each acquisition by year. Later parents are visible in the individual path. One deal can name several businesses, as in the combined Spinner and Nullsoft entry in the [filed acquisition table, PDF page 32](https://www.sec.gov/Archives/edgar/data/1105705/000104746906001488/a2167198zex3.pdf#page=32). The shelf counts neither distinct deals nor all properties presently held by a company.

Search terms also match notes, so SHOUTcast finds Nullsoft. Follow the links for GeoCities, ICQ, Skype and Hotmail to compare the acquisition with a later service change or a mailbox limit.

## Data and methods

Selected historical transactions documented in company statements and public filings. Each event has a date and source. This is a fixed edition. Source pages can change independently.

The hand-reviewed records in [events.json](web/data/events.json) each carry their public source. The two Elance and oDesk rows describe the same combination from different starting points. Do not add rows to estimate deal volume. Renames, purchases, combinations and mergers are separate event types. The date represents the documented event or confirmation. The Offerpal record dates the filing rather than inferring the rename date. Add a unique id, from, to, date, kind, note and HTTPS source. The path builder follows exact names in chronological order and stops at repeated names. Search includes all names in a path. Filters apply to the starting row.

## Using a shared link

Copy link to selection preserves the public record without search text. The standard CoolCode header provides site search, aggregate visit counts by tool ID and the report form. No search text or account information is required. This edition has no scheduled downloads. Updates follow editorial review.

## Expand or customize

Edit the data under `web/data/` and check each source against its original record. Retain the prior edition in Git. For a new edition, revise `config/edition.json`, the visible dates and examples, the scope in `tool.json` and the evidence checks. Update counts only after reconciling changes. Searches run locally in the tab. No account or API key is required. Opening source links contacts the named provider.

Run the following from the repository root with Python 3.12+ and Node 24+. Building uses only local files.

```sh
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -v
python3 scripts/build.py
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000/ for a local preview. For the browser tests install `python3 -m pip install -r tests/browser-requirements.txt`, then `python3 -m playwright install chromium` and run `python3 tests/browser_smoke.py`. Set CHROMIUM_PATH to use an existing Chromium binary. Pull requests run checks. After review, a push to main runs the tests and publishes the static build through GitHub Pages. Forks need their own Pages configuration and site metadata.
