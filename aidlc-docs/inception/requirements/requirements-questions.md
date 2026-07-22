# Requirements Clarification Questions

Answers inferred from the senior UX proposal intake (`ux-proposal-intake.md`) and As-Is reverse engineering.  
**Override any `[Answer]` if you disagree, then tell the agent to continue.**

## Question 1
What is the primary goal of this request right now?

A) Product strategy only — validate/prioritize the 4 UX strategies and produce a phased roadmap (no implementation yet)

B) Implement a first vertical slice (MVP) of the highest-priority strategy on the existing editor

C) Full multi-phase implementation plan + start Phase 1 coding in this session

D) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 2
Which strategy should be Phase 1 (highest ROI first)?

A) Semantic Zoom / Responsive Node Leveling (Far zoom → badges & headers; Near → full content)

B) Focus Mode dimming (selected branch bright, rest dimmed)

C) Asset Card-to-Overlay (canvas keeps minimal node; click opens large preview drawer)

D) Minimap + Quick Search

E) Package A+B as one “readability MVP” (semantic zoom bands + focus dimming)

F) Other (please describe after [Answer]: tag below)

[Answer]: E

## Question 3
Should Focus Mode / Semantic Zoom apply to shared read-only maps (`SharePage`) as well as the editor?

A) Editor only first

B) Editor + Share (same LOD/focus behavior)

C) Editor + Share, but Focus Mode editor-only

D) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 4
For Auto-Collapse by Depth, how should hierarchy be derived? (Today the graph is mostly flat — collapse does not hide children.)

A) Infer tree depth from edge connectivity (BFS/DFS from a root / selected node)

B) Add explicit `parentId` / depth to the map schema (breaking or migration needed)

C) Defer depth collapse; only do zoom-based embed collapse + Focus Mode first

D) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 5
Far-zoom media representation — preferred default?

A) Type icon + short title + count badge only (most minimal)

B) Tiny fixed-size thumbnail (e.g. 32–48px) + title

C) User preference toggle later; ship A first

D) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 6
Persistence: should LOD / Focus / collapse-by-depth state be saved in `map.viewState` / map JSON, or stay session-only UI?

A) Session-only (reset on reload)

B) Persist zoom band prefs + manual collapse in map JSON

C) Persist viewState zoom/pan only (as today); LOD rules are always computed live

D) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 7
Success metric for Phase 1 — how will we know it worked?

A) At ≤30% zoom, primary labels remain readable and embeds do not dominate the canvas

B) User can focus a branch and work without visual interference from distant media

C) Both A and B

D) Other (please describe after [Answer]: tag below)

[Answer]: C
