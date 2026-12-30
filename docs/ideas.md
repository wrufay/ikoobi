# Ideas and plan

Nothing here is built. These are options to pick from, not a commitment.

## Next up: how long would this take?

The goal is to see how long each book, and the whole map, would realistically take.
It comes in two steps, and step 1 is useful even if step 2 never happens.

### Step 1: reading time from a plan

Set one number for the whole app, pages per day. Each book then shows how long it would take:

```
days = pages / pages per day
```

At 20 pages a day, a 300-page book takes 15 days.

### Step 2: let real reading update the pace

Add one optional field to books that have been started: "I'm on page…". Starting a book
records page 0, and each update saves only the date and the page.

The pace begins as the plan and moves toward what actually happens:

```
pace      = (plan × 7 + pages read recently) / (7 + days counted)
days left = pages left / pace
```

- **Recently** means the last 14 days, or since the first entry if that is more recent.
- **Days counted** includes days with no reading, so the estimate stays honest.
- **The 7** makes the plan count like one week of reading, so a single great or terrible day
  doesn't swing everything.

**Example:** the plan is 20 pages a day, but the first week comes to 70 pages. The pace
becomes (140 + 70) / 14 = 15 a day. A book with 300 pages left goes from 15 days to 20.

**It must be deterministic.** The same plan, log and date always give the same answer. Store
only the plan and the log, and calculate the pace from them each time. Fixing a typo in the
log then fixes everything after it.

**It must stay light.** No streaks, goals or overdue warnings. Falling behind only moves the
estimate.

### Still to decide

- Pages per day or minutes per day? Pages is simpler. Minutes would also need a reading
  speed (2 minutes a page is a reasonable start), but could account for dense books.
- With several books on the go, should the daily pages be split between them, or should each
  estimate assume it is the only one being read?

## A 3D notebook for each book

For the books actually being read, a place to keep notes that feels like an object. You pick
it up, open it and fill it with things. Each book gets the style that suits it, or none.

The descriptions below come from two reference images the user shared. They are inspiration
for the feel, not designs to copy.

### Style 1: the stuffed wallet

*Reference: an app icon of a leather organiser, held shut by a strap.*

- A soft, dark leather cover with rounded corners, folded over a thick stack of pages.
- A red elastic band wraps around it and keeps everything in.
- Things stick out of the edges: a paper-clipped map, a yellow sticky note with handwriting,
  a "sign here" tab, loose slips of paper.
- **The feel:** compact, private and well used. You can tell how much is inside before
  opening it.
- **Could suit:** quick, scattered notes, such as quotes, page references and passing thoughts.
- **Interaction:** pull the band aside to open it, then take out a slip to read or edit it.
  The wallet gets fatter as notes are added.

### Style 2: the open journal

*Reference: a ring binder lying open, laid out like a scrapbook.*

- Two facing pages joined by metal rings, with a dark cover and a stack of page edges
  showing around them.
- Pages hold a loose collage: taped photos, tilted instant prints, torn scraps of paper, a
  clipped sheet of lined paper, cut-out pictures.
- Handwritten text sits directly on the page between them, with plenty of empty space.
- **The feel:** slow, personal and decorative. The arrangement is part of the note.
- **Could suit:** books worth lingering over, with longer reflections and pictures.
- **Interaction:** turn the pages, then drag, tilt and layer pieces anywhere on them.

### What they share

- **Chosen per book.** The user picks wallet, journal or nothing, and more styles could come
  later.
- **The same kinds of pieces in both:** text, sticky note, quote with a page number, photo.
  Switching style should never lose notes, though a journal layout may not carry over.
- **Physical details mean something.** Thickness shows how much has been written, and a tab
  marks something to come back to.
- **Easy to write in.** The object can be 3D, but a note being read or edited should be flat,
  facing the user and quick to type into. Everything needs to work by keyboard, and
  animations stay off when the system asks for reduced motion.

### Still to decide

- Does the current "Why this one?" note become the first page, or stay separate? It is about
  choosing a book, while the notebook is about reading it.
- How realistic should it look: real leather and paper textures, or simpler shapes that keep
  the same objects? This should follow the redesign in `design.md`.
- Where does it open from: the book itself, or the details panel?

### Worth knowing first

- Adding a notebook is just a choice the user makes. It doesn't need a "reading" or
  "finished" status.
- Notebook thickness must not be confused with book width, which compares page counts
  (see `book-width.md`). Keep notebooks off the shared scale.
- Photos would soon fill localStorage, which holds roughly 5 MB. They would need IndexedDB,
  which is also in the browser and needs no backend.
- **A small first version:** one style, text and sticky notes only, with opening and closing.
  Photos, dragging and the second style can follow.

## Libby

Bring in what the library knows: what can be borrowed, what is on loan, and how far along
each book is. There are three levels, and each works without the next.

### Level 1: what can be borrowed now

Choose a library once, and each book shows whether it is available and how long the wait is.

- Uses OverDrive's public catalogue service. Checked on 2026-12-30: it needs no login or key,
  allows calls from the browser, and returns copies, holds and estimated wait in days.
- The hard part is matching an Open Library book to the right Libby edition.
- **How it could look:** books available now are solid and ones with a wait are faded. Or a
  longer wait places a book further back. Books the library doesn't have could be outlines.

### Level 2: past loans, from a file

Libby's Timeline can be exported. Load the file to fill in past books, and load a newer one
to update them without duplicates.

- It shows what was borrowed, not what was finished.
- **How it could look:** past books as thin spines on their own shelf, in borrowing order and
  on the shared width scale. A book borrowed several times looks more worn.

### Level 3: live loans and reading progress

Link the Libby account so the app updates by itself as the user reads.

- **Loans, holds and due dates** look possible, since BookLife MCP (below) offers them.
- **Reading progress is unknown.** Libby syncs the reading position between devices, but
  whether we can read it is untested. This is the first thing to check.
- It would refresh every few minutes, not instantly. Books sent to a Kindle would not report
  progress, because that goes to Amazon.
- It probably needs something outside the browser to talk to Libby and keep the login safe:
  a small backend, or the desktop app below.
- **How it could look:** a book fills with colour as it is read, and a loan's edge fades as its
  due date gets closer. These need to look different from each other.
- Progress could feed the pace in "how long would this take?" with no typing.

### Worth knowing first

- All of this is unofficial. It could break, and whether OverDrive's terms allow it is
  unconfirmed.
- Levels 2 and 3 move towards tracking, which `CONTEXT.md` rules out unless asked for. Update
  that rule if they get built. Still no goals, streaks or overdue warnings.
- **An MCP is a separate idea.** It lets Claude answer questions about Libby in chat, but does
  not put anything on the map. [BookLife MCP](https://github.com/andylbrummer/booklife-mcp)
  already does this (not tried or reviewed). Making our own would only be worth it if Claude
  should help arrange the map, and the books would have to move out of localStorage first.

## Desktop widget

A small window that sits on the laptop's desktop, perhaps showing only the current book,
filling up as it is read.

| Option                 | What it gives                                | Catch                                    |
| ---------------------- | -------------------------------------------- | ---------------------------------------- |
| Safari's "Add to Dock" | The app in its own window, with no work      | Not a widget                             |
| Übersicht              | Web-style widgets on the desktop             | Separate piece, can't see the saved books |
| **Tauri desktop app**  | The current app plus a small frameless window | Medium effort                            |
| Native Mac widget      | Sits with Apple's own widgets                | Rewritten in Swift, limited refreshes    |

**Leaning towards Tauri.** It reuses the React app, and could also talk to Libby in the
background and keep the login in the Mac's Keychain, so level 3 would need no separate
backend. Existing books would have to be moved over from the browser once.

## Better covers

Open Library's covers are patchy. These are separate ideas, and each works without the others.

- **Upload your own.** Choose an image file for a book, perhaps by clicking its cover in the
  sidebar. The spine colour would be sampled from it as usual.
  - A file, not a link: links break, and many sites block the access needed for the spine colour.
  - Storage is the main limit. Shrinking images to about 400px wide should fit dozens in
    localStorage. Covers for most books would need IndexedDB, as notebook photos would.
  - Copyright is unlikely to matter while images stay in this browser. Look again before
    hosting uploads, sharing libraries or publishing cover images.
- **Pick another cover.** Choose from the covers of a book's other editions. This could be part
  of the edition picker below. Still to decide: does picking an edition change the page count
  only, or the cover too?
- **Illustrated covers.** Give books without a cover a simple drawn design, chosen from the
  title so it never changes. Inspired by [Sunny's Desk](https://github.com/sxnnywu/sunnys-desk),
  which has no licence file, so draw our own.

## Other ideas

- **Backup file.** Save the library to a file and load it back. Small to build, and worth doing
  early, because clearing the browser's data currently loses every book and note.
- **Edition picker.** Click a page count, see the editions Open Library knows about, and pick
  the one you would actually read. This is the best fix for wrong page counts, and needs no
  key or backend.
- **Goodreads import.** Load the CSV file Goodreads lets you export. No API needed. Only worth
  it if there is a library there to bring over.
- **More of a mind map.** Drag books around freely, or draw links between related ones.

## Considered: other book sources

Decision for now: **stay with Open Library**. It is free, needs no key, works from the
browser, and gives a median page count across editions. The notes below are from general
knowledge, so check them before relying on them.

| Source       | Why not                                                                     |
| ------------ | --------------------------------------------------------------------------- |
| Goodreads    | Stopped issuing new API keys in December 2020                               |
| Google Books | Realistically needs a key, and page counts are for a single edition         |
| Hardcover    | Needs a private token, which means adding a backend. Closest to Goodreads   |

No source has perfect page counts, so switching would not remove the need to edit them.
