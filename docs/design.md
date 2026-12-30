# Design

A living document, updated as decisions are made.

## The look: iTunes, circa 2009

The library as a music collection, with 3D books in place of albums.

- **Layout:** metal toolbar, sidebar, dark stage, status bar. Fills the window like an app.
- **Sidebar:** "All" and five playlists. The selected book sits at the bottom, where
  iTunes showed what was playing, with its page count, playlist and note.
- **Grid:** dense, fitting as many books per row as the window allows.
- **Shelf:** one row of spines on a reflective floor, a nod to Cover Flow. The selected book
  turns to face you. The previous and next buttons step through the books. Reflections don't
  appear in Firefox.
- **Status bar:** number of books and total pages for the open list.
- **Welcome:** a plain sheet that drops from under the toolbar on the first visit, as Mac
  dialogs did.
- **Snow:** small, slow, see-through symbols over the stage. Decoration that can be turned off.
- **Tooltips:** small and pale yellow, like the Mac's at the time, after a short pause.
- **Type:** Lucida Grande, the Mac system font of the time.
- **Colour:** grey metal and iTunes blue for selection. Covers supply the rest.
- **Dark mode:** graphite metal. The stage is dark in both modes.
- No fake window buttons, volume slider or play button: every control does something.

## Decided

- The iTunes version is the design. Build on it from here.
- Books are 3D objects, drawing on the references below.
- Keep it simple. Combine a few ideas instead of using all of them.

## References

| Reference       | What it shows                                                 | How we use it             |
| --------------- | ------------------------------------------------------------- | ------------------------- |
| iTunes          | Sidebar, dense cover grid, view switcher, totals at the bottom | **Use** as the structure. The user's favourite |
| libra.re        | Small 3D books with visible thickness, title and author below | **Use** for books in the grid |
| Stripe Press    | A row of spines, with the selected book turned to face you    | **Use** as a second view, for comparing widths |
| Gestalten       | One large book beside its details, with a strip of others     | **Use** for the details panel, simplified |
| Michele Du      | Angled books that turn toward you on hover                    | Covered by the Stripe Press view |
| POD Reading     | Books scattered in open space around a title                  | Skip for now. Hard to scan with many books, but relevant if the mind map idea grows |
| Wef             | A large open magazine with turning pages                      | Skip. We have covers, not page contents |

## Constraints

- Open Library supplies front covers only. Spines have to be made from the cover's edge or
  colours, with the title set on top.
- Real book heights are unknown, so all books should be the same height. Varying them would
  suggest a comparison the data doesn't support.
- The angle in the grid makes thickness a hint. Exact comparison belongs in the shelf view,
  where spines face the viewer. The rules in `book-width.md` still apply.
- iTunes is the inspiration, not something to copy. Don't use Apple's logos, icons or images,
  or put "iTunes" in the app's name. Move further from the look before any public launch.

## Open questions

1. How far should it move from iTunes over time? The colours, the top bar and the font are the
   most recognisable parts.
2. Should lists stay at five, or become groups the user can create and delete freely?

## Decision log

| Date       | Decision                                                      |
| ---------- | ------------------------------------------------------------- |
| 2026-12-30 | Replace the original design; explore 3D books, led by iTunes  |
| 2026-12-30 | Prototype two versions on branches: iTunes and white museum       |
| 2026-12-30 | Choose iTunes; delete the museum and original designs         |
