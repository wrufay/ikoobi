# ikoobi

Formerly readingviz. The localStorage keys still use the old name. **Don't rename the keys**:
saved libraries would disappear.

A personal, single-user space for thinking about which books to tackle this year.
It is a mind map for books: put them all in view, group them, jot down why.

**It is not a reading tracker.** Don't add statuses, progress, ratings, goals, streaks or
finish dates unless explicitly asked. Page counts exist only to compare how long books are.
Light, optional pace logging is being considered, but it is only an idea until the user
asks for it (see `docs/ideas.md`).

**Keep writing in the app to a minimum.** The goal right now is to show the user's vision
visually. Leave out labels, hints, taglines and explanations unless asked, even if that makes
something ambiguous. The user will add wording later. Book titles, authors and the user's own
notes are content, so they stay. Icon-only controls still get an `aria-label`, which isn't
visible, and a one- to three-word tooltip through `data-tip`. Write any visible wording in plain lowercase. The
user plans to rewrite it in their own voice.

**Sprinkle in small text symbols now and then.** Use these, or variations on them, as
decoration in the app:

```
˖ ݁♬⋆.˚
⋆✴︎˚｡⋆
✶⋆.˚
⋮ ⌗ ┆
.˚❆ .
```

Keep them occasional: one small cluster in a spot that suits it, not on every screen. The user
found one alone in the middle of an empty list confusing, so keep them beside something. They are decoration, so never use one as the only sign of what
a control does, and wrap them in `aria-hidden="true"` so screen readers skip them.

**The user is learning, so leave the thinking to them where possible.**

- **Git:** don't commit, branch, merge or push unless asked. The user wants to run git
  themselves. When it's a good moment for a git step, say which command and why, briefly.
- **Design and code architecture:** before a decision that shapes either, ask what the user
  thinks first. Then offer options and trade-offs, and let them choose. Explain unfamiliar
  terms in plain words.
- **Small or routine things:** just do them. Don't turn every change into a lesson.

## Where things are written down

| File                 | What it covers                                          | Read it before          |
| -------------------- | ------------------------------------------------------- | ----------------------- |
| `CONTEXT.md`         | Purpose, what is built today, code layout               | Anything                |
| `docs/design.md`     | Look, layout and design decisions                        | Changing how it looks   |
| `docs/book-width.md` | How widths are calculated and kept comparable           | Touching widths or pages |
| `docs/ideas.md`      | What might come next, and options already ruled out     | Starting a new feature  |

`CLAUDE.md` only imports this file, so edit this one. When an idea gets built, move it out
of `docs/ideas.md` and describe it here, with its own doc if it needs explaining.

## What is built

- **Search** looks up Open Library (free, no API key) and adds books to the library.
- **Library** shows every book as a 3D object built from its cover. The spine colour is
  sampled from the cover, because Open Library has no spine images.
- **Two views**: a grid of angled books, and a shelf of spines side by side. On the shelf,
  widths are exact and the selected book turns to face you.
- **Lists** are five groups the user can rename and use as a filter (called clusters in the
  code). New books land in the first list, or in whichever list is open.
- **Details** for the selected book: page count, list, a free-form note
  and remove.
- **Page counts** come from Open Library and can be edited.
- **Welcome** is a small sheet under the toolbar with three short tips, shown until it is dismissed once.
- **Snow** falls over the books, with a button in the status bar. It is on by default, but off
  when the system asks for reduced motion. Using the button saves the choice.
- **Dark mode** follows the system setting, checked when the page loads, until the toggle is
  used. Only the toggle saves a theme, so don't save it on load.

## Code

Vite, React, TypeScript, plain CSS. Frontend only, with no backend or accounts.

```
src/
  App.tsx        page layout, open list, view, selected book
  types.ts       Book, LibraryBook, ClusterId
  components/    Book3D (the 3D box), BookItem, BookFields, BookSearch, ListNav,
                 ViewSwitch, Welcome, Snow, Icon
  hooks/         useLibrary (all book data), useBookSearch, useSpineColour,
                 useTheme, useSnow, useLocalStorage
  lib/           openLibrary (the only API code), clusters (list order, default),
                 bookWidth (the shared page scale), coverColour (spine colours)
  styles/        book3d.css (book geometry), app.css (this design)
```

```
npm install
npm run dev      # local dev server
npm run build    # type-check and production build
```

## Data

Everything lives in this browser's localStorage, under `readingviz:books`,
`readingviz:clusters`, `readingviz:theme`, `readingviz:welcomed` and
`readingviz:snow`. Clearing site data erases it, and it does not
sync between browsers. Changing the shape of stored data must keep existing libraries
working.

There is no backup. The saved books belong to one browser at one address, so opening the app
on a different port shows an empty library.

## Good to know

- **One dev server at a time.** Vite refuses to start a second one for this project. If one is
  already running, use it at http://localhost:5173.
- **Test in a separate browser profile**, never the user's own, so their library isn't touched.
- **There are no automated tests.** Changes have been checked by hand and with throwaway
  browser scripts. After touching the 3D book, check that each unselected spine on the shelf is
  still exactly pages x scale wide. That is the promise the app makes.
- **The 3D geometry is delicate.** Everything in `book3d.css` follows from one angle, `--turn`,
  and the spine/cover corner staying on the screen plane. Moving that corner makes perspective
  distort the widths.
- **Open Library is patchy.** Large covers sometimes fail when the medium one works, so
  `Book3D` tries large, then medium, then a plain cover with the title.
