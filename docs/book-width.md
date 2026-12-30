# How book widths work

The shelf view lines books up with their spines facing you. The point is to compare lengths
for real, so the width is a measurement, not decoration: **a book with twice the pages is
drawn exactly twice as wide.**

## The formula

```
width in px = pages × pxPerPage
```

`pxPerPage` is normally `0.1` for a book 240px tall, and it is the same number for every book.
Each view may draw books larger or smaller, but always all of them by the same factor.

| Pages | Width |
| ----- | ----- |
| 100   | 10px  |
| 300   | 30px  |
| 800   | 80px  |
| 1,200 | 120px |

The ruler under each spine uses the same scale, with one mark every 100 pages. You can count
marks instead of judging widths by eye.

### Very long books

A card has room for 180px, which is 1,800 pages. If the longest book in the library is
longer than that, the scale becomes `180 / longest` for **every** book. The widths all
shrink together and the proportions hold. This uses the whole library, even when a
cluster is filtered, so filtering never changes a book's width.

## What keeps it comparable

- **Starts at zero.** There is no minimum width or padding that would flatter short books.
- **Linear.** No square roots or logs to make things look tidier.
- **Same height.** Every book in a view is equally tall, so the visible area is proportional too.
- **No perspective distortion.** On the shelf, spines lie exactly on the screen plane, where
  perspective has no effect.
- **The grid is only a hint.** Books there are angled, so thickness is visible but
  foreshortened. Use the shelf to compare.

Widths are not physically exact. They exaggerate real thickness somewhat so differences
are easier to see, but by the same amount for every book.

## Where page counts come from

Open Library's `number_of_pages_median`: the median across all editions of a book. That is
fairer than one arbitrary edition, which might be large print or a pocket paperback.

It can still be wrong. *War and Peace* came back as 704 pages when this was built, far
below a typical complete edition, likely because single volumes of multi-volume sets are
counted as editions. So:

- Each book's page count is **editable**, and your number is never overwritten.
  For books that matter, type in the count from the edition you would actually read.
- Books with no page count show their cover on the shelf, not a spine, because a guessed width
  would be misleading.
- Books saved before this feature get their counts looked up on the next visit.

## What it can't tell you

Pages are not a perfect unit. A dense page of philosophy holds more words, and takes
longer, than a page of a roomy paperback. Word counts would be better, but Open Library
doesn't offer them. Treat small differences as a tie and large ones as real.

Ideas that build on page counts, including reading time and picking an edition, are in
`ideas.md`.

## In the code

- `src/lib/bookWidth.ts`: the shared scale
- `src/styles/book3d.css`: the book's geometry
- `src/components/Book3D.tsx`, `BookItem.tsx`: the book, and its ruler on the shelf
- `src/lib/openLibrary.ts`, `src/hooks/usePageBackfill.ts`: page count lookups
