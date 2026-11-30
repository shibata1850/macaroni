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
- User explicitly wants Party Plan/Drink/Dessert to be embedded as images directly on the page like Lunch — not opened in a PDF viewer or iframe.
- Project currently lacks PDF-to-image conversion functionality; adding it is required to fully unify display.
- Existing menu content is preserved when unifying layout — only display/frame changes.
- Footer image cropping adjusted twice: first removed white guidance area, then expanded crop so the full exterior building is visible.
- Iterative UI polish: user reports issues by location; assistant inspects and unifies.

## Open questions & assumptions

- Assumption: "TOP" refers to the top navigation menu area, not a route or page named Top.
- No global `.bolt/prompt` provided; styling standards are inferred from user feedback each turn.
- Pending: whether user will approve adding PDF-to-image conversion so Party Plan/Drink/Dessert can be converted to static images and embedded like Lunch.
- Unknown: whether other UI areas still have layout/text/background inconsistencies beyond what has been addressed.