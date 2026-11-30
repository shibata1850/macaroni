# Project memory

## Product intent & audience

- Japanese-language restaurant web UI built with Vite + React.
- Menu sections include: Lunch, Dinner, Party Plan, Drink, Dessert.
- Footer contains an exterior photo (外観写真).

## Brand personality & voice

- Tone: polite, apologetic when acknowledging issues, direct in progress reports.
- Communication language: Japanese.

## Visual design & UX direction

- Text consistency: same font size, weight, and line height across top menu labels (closed and open states) and guide text.
- Lunch and Dinner are the reference/standard layout: menu content is embedded directly on the page as static images (no PDF viewer).
- All menu sections must match Lunch/Dinner display style — image directly pasted on the page, same frame and height.
- All menu display frames must have white/light background — no dark or black backgrounds anywhere in menu display areas.
- Footer exterior photo: must show the entire building (外観全体); no cropping that cuts the building mid-way; photo only, no guidance text or white area.

## Decisions, constraints & rationale

- Build verification is performed after each styling change (build must pass before reporting done).
- Lunch and Dinner menu layout chosen as the canonical image-based pattern for all menu sections.
- User approved adding PDF-to-image conversion; feature was implemented and Party Plan/Drink/Dessert now load PDFs as images and are embedded directly on the page like Lunch — no PDF viewer, no iframe, no dark/black viewer background, no PDF controls.
- PDF-to-image conversion functionality has been added to the project; display unification across all menu sections is complete.
- Existing menu content is preserved when unifying layout — only display/frame changes.
- Footer image cropping adjusted twice: first removed white guidance area, then expanded crop so the full exterior building is visible.
- Iterative UI polish: user reports issues by location; assistant inspects and unifies.

## Open questions & assumptions

- Assumption: "TOP" refers to the top navigation menu area, not a route or page named Top.
- No global `.bolt/prompt` provided; styling standards are inferred from user feedback each turn.
- Resolved: PDF-to-image conversion approved and implemented; all menu sections now unified.
- Unknown: whether other UI areas still have layout/text/background inconsistencies beyond what has been addressed.