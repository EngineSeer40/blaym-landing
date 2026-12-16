# Spec: highlight search terms in code

Status: proposed. Implement in blaym-notebook (history view), then re-render the search screenshots in the docs (`content/docs/how-to/search-*.png`).

## Problem

Search lists matching moments and opens the notebook at that moment, but the matched term is not marked. In long cells or outputs the user has to find the term by eye.

## Behaviour

1. While a search term is active, every case-insensitive match of the term is highlighted in:
   - the code of the cell shown in the notebook view at the selected result;
   - text outputs (including error messages) shown in that view;
   - the result row's preview in the left panel (the "…ontour density fig_contou…" snippets).
2. Matching mirrors what the search index matches. The term is a word or the start of one, so highlight at word starts, not inside words.
3. The first match in the notebook view scrolls into view when a result is selected.
4. Selecting another result moves the highlight to that moment. Clearing the search field removes all highlights.
5. Highlighting is display-only. It must not change cell content, the recorded history or the diff view.
6. Not highlighted: images and charts (not searchable), cells that did not match at the selected moment.

## Appearance

- Use a single marker style across code, outputs and previews: a translucent cyan background (the primary colour at about 25% alpha) with no change to text colour, so syntax colours stay readable.
- The current result's first match uses a stronger fill than other matches in the view.

## Acceptance

- Search `contour`: the preview rows and the matched code lines show `contour` marked; `fig_contour.show()` highlights `contour` only.
- Search a term that appears in a cell's output only: the output is marked and the code is not.
- Clear the field: no marks remain, and scroll position is unchanged.

## Open questions

- Highlight all matches in the view, or only those in the selected cell?
- Should the highlight persist after the user starts editing or switches branch?
