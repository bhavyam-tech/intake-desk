# Afterframe Student Shorts

An original, self-contained film catalogue for a fictional student festival. Search six films by title, director, language or genre. Open a screening to read its synopsis, venue and start time. Save films to a shortlist and revisit it after reloading.

## Run

Open `index.html` alongside `style.css`, `programme.js` and `app.js` in a current browser. No installation or internet connection is required. The demo uses standard browser JavaScript, a permitted alternative in the assignment. Native buttons and a modal dialog provide keyboard activation, Escape dismissal and focus restoration.

## Development prompt and AI contribution

The implementation brief given to Codex was “Build an isolated, self-contained interactive film-catalogue demo asset ... Use original fictional student festival films, search, details, and favourites persisted locally, responsive and keyboard accessible.” The brief also requested an offline runnable application and dependency-free tests.

Codex authored the fictional screenings and poster geometry, separated catalogue behaviour from its DOM view, implemented the interactions and wrote and ran the tests. The project contains no third-party film metadata or artwork.

## Corrections from reviewing the first implementation

1. A test for the director query `ines rios` returned an empty list even though Inés Ríos was in the programme. Lowercasing had preserved the accents. The corrected normaliser now decomposes Unicode strings and strips combining marks on both sides of the comparison. The displayed name retains its accents.
2. A simulated browser that denied writes to local storage threw during a save. The corrected handler keeps the in-memory shortlist, returns a persistence flag and displays a notice about the current visit. Repeated toggles continue to work.

Codex made these corrections after running the first test suite. The original run had six passing checks and the two failures above.

## Verification

Run `node --test programme.test.cjs` with Node.js 22 or later. The suite exercises combined term matching, accent handling, empty results, saved-only filtering, reload persistence, invalid stored data and denied storage. The UI uses the same model the tests import.

For a keyboard walkthrough, search for a title, Tab to its details, activate it, press Escape, and save the film. Open Favourites to verify it appears there.
