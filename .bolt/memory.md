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
- Menu layout: Lunch and Dinner are the reference/standard layout (image-based display); all other menu sections must use the same frame, display style, and height.
- All menu display frames must have white/light background — no dark or black backgrounds anywhere in menu display areas.
- PDF display areas (Party Plan/Drink/Dessert) had black background issue; both outer container and inner PDF frame forced to light display.
- Footer exterior photo: must show the entire building (外観全体); no cropping that cuts the building mid-way.
- No guidance text or white guidance area in footer — photo only.
- Footer image cropping done at image/crop level (white was part of the original image, not CSS).

## Decisions, constraints & rationale

- Build verification is performed after each styling change (build must pass before reporting done).
- Lunch and Dinner menu layout chosen as the canonical image-based pattern for all menu sections.
- PDF viewer display and per-section clipping removed in favor of unified image display for all menus.
- Existing menu content is preserved when unifying layout — only display/frame changes.
- Black background on Party Plan etc. fixed by forcing both outer menu container and PDF frame to white/light background.
- Footer image cropping adjusted twice: first removed white guidance area, then expanded crop so the full exterior building is visible after over-cropping.
- Iterative UI polish: user reports issues by location; assistant inspects and unifies.

## Open questions & assumptions

- Assumption: "TOP" refers to the top navigation menu area, not a route or page named Top.
- No global `.bolt/prompt` provided; styling standards are inferred from user feedback each turn.
- Pending: whether PDF content for Party Plan/Drink/Dessert has been or needs to be converted to static images to fully match Lunch/Dinner display.
- Unknown: whether other UI areas still have layout/text/background inconsistencies beyond what has been addressed.