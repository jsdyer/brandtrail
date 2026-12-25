# Brand Trail

[Open Brand Trail](https://coolcode.ca/brandtrail/) · [Browse the data](web/data/)

Trace internet brands through renames, acquisitions and mergers with links to the original public records.

<!-- coolcode:guide -->
Match Freedom Mobile and Shaw to two separate deals on April 3, 2023. Follow the cables to the original announcements, then compare WIND with Shaw. Search two names to make your own challenge. A path ends at the last recorded event and may predate a later sale.
<!-- /coolcode:guide -->

## Play a round

[Try Canadian telecom](https://coolcode.ca/brandtrail/#play=telecom) or [open the two dated trails](https://coolcode.ca/brandtrail/#answer=telecom). Choose a company on the right twice, once for each name. The same buyer can appear twice. The game gives one point for each match to the company named in that deal. Revealing the answer skips scoring. The lines then show the recorded destinations, with your guesses listed separately. Your picks stay in memory in this tab and disappear on reload.

[Quebecor and Shaw](https://www.quebecor.com/en/-/quebecor-closes-acquisition-of-freedom-mobile-934630) announced Videotron’s acquisition of Freedom Mobile on April 3, 2023. [Rogers](https://about.rogers.com/news/rogers-closes-transformative-merger-with-shaw/) separately announced completion of its merger with Shaw that day. Use **Compare full records** to follow the [change from WIND Mobile to Freedom Mobile](https://coolcode.ca/brandtrail/#record=wind&vs=shaw) before those deals.

The menu contains seven featured rounds and **Shuffle two deals**, which draws from the acquisition and merger records without repeating either record in the pair. To make a challenge for a friend, open **Search**, compare two brands and choose **Make a challenge**. Each trail needs a distinct first acquisition or merger. [Try AltaVista and King](https://coolcode.ca/brandtrail/#play=altavista,king). A purchasing group can act through a subsidiary. The source notes explain these cases. Additional answer choices are drawn from other buyers and merger partners in the collection.

## Explore the early web

[Compare GeoCities and Netscape](https://coolcode.ca/brandtrail/#record=geocities&vs=netscape), then open [AltaVista](https://coolcode.ca/brandtrail/#record=altavista) to see two separate purchases in 2003. The buyer selector groups the first step of each acquisition by year. Later parents are visible in the individual path. One deal can name several businesses, as in the combined Spinner and Nullsoft entry in the [filed acquisition table, PDF page 32](https://www.sec.gov/Archives/edgar/data/1105705/000104746906001488/a2167198zex3.pdf#page=32). The shelf counts neither distinct deals nor all properties presently held by a company.

Search terms also match notes, so SHOUTcast finds Nullsoft. Follow the links for GeoCities, ICQ, Skype and Hotmail to compare the acquisition with a later service change or a mailbox limit.

## Data and methods

Selected historical transactions documented in company statements and public filings. Each event has a date and source. This is a fixed edition. Source pages can change independently.

The hand-reviewed records in [events.json](web/data/events.json) each carry their public source. The two Elance and oDesk rows describe the same combination from different starting points. Do not add rows to estimate deal volume. Renames, purchases, combinations and mergers are separate event types. The date represents the documented event or confirmation. The Offerpal record dates the filing rather than inferring the rename date. Add a unique id, from, to, date, kind, note and HTTPS source. The path builder follows exact names in chronological order and stops at repeated names. Search includes all names in a path. Filters apply to the starting row.

## Using a shared link

Copy link to selection preserves the public records without search text. Copy challenge link and Copy answer link share only the round or public pair IDs and the reveal state. The standard CoolCode header provides site search, aggregate visit counts by tool ID and the report form. No search text or account information is required. This edition has no scheduled downloads. Updates follow editorial review.

## Expand or customize

For another featured round, add an entry to `pairs` in [rounds.mjs](web/rounds.mjs) with a stable id, title, hook and two cards. Each card names the starting record ID, first deal ID on its path, illustration ID and optional short label. Supply an extra deal ID as a distractor, plus another in `other` if both deals have the same destination. Check the three distinct options and both source dates with the tests. New direct deals are eligible for shuffle automatically.

Edit the data under `web/data/` and check each source against its original record. Retain the prior edition in Git. For a new edition, revise `config/edition.json`, the visible dates and examples, the scope in `tool.json` and the evidence checks. Update counts only after reconciling changes. Searches run locally in the tab. No account or API key is required. Opening source links contacts the named provider.

Run the following from the repository root with Python 3.12+ and Node 24+. Building uses only local files.

```sh
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -v
python3 scripts/build.py
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000/ for a local preview. For the browser tests install `python3 -m pip install -r tests/browser-requirements.txt`, then `python3 -m playwright install chromium` and run `python3 tests/browser_smoke.py`. Set CHROMIUM_PATH to use an existing Chromium binary. Pull requests run checks. After review, a push to main runs the tests and publishes the static build through GitHub Pages. Forks need their own Pages configuration and site metadata.
