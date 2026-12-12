# #17 Virtual Bookshelf (Beginner)

Built by MITHAIGHAR TOUFIQ

Your book collection as CSS book spines on a wooden shelf, with full add/edit/delete.

## Features
- Books rendered as coloured spines (height grows with page count, status dot: Want to Read / Reading / Finished); click a spine to jump to its card
- Add, edit and delete books (title, author, pages, status, 0-5 rating, spine colour) with validation and duplicate detection
- Star rating on cards, one-click "next status" cycling, search, status filter, sorting
- Stats: total, finished, in progress, pages read; collection persists in localStorage

## How to run
Double-click `index.html`. Works offline via `file://`.

## Tech
Single self-contained HTML file, inline CSS + vanilla JavaScript, localStorage. No external images.

## Honest limitations
- Data lives only in this browser on this device; clearing browser data erases the shelf. No account or sync.
- Covers are generated spine art, not real book covers.
- Seed books are starter examples — delete or edit them freely.
