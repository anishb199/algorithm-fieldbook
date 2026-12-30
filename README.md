# Interview Fieldbook

[Open Interview Fieldbook](https://anishb199.github.io/algorithm-fieldbook/)

A mobile-friendly reference for coding and software design interviews. The original Pages address and all 37 topic anchors are preserved. Save index.html for offline study. External references need a connection.

## Study modes

- Quick Recall shows recognition cues, a decision rule and a failure case.
- Deep Dive pairs a step-by-step walkthrough with C# and Java examples and checks.
- Interview includes an optional timer, a scenario, a follow-up and hidden answers.

Use Topics on phones or the sidebar on desktop. Search by concept or code, or select a section. Previous and Next keep the current mode. Timer durations are not saved. Only manually selected ratings affect the review schedule.

## Build and test

Run node build.cjs with Node 20 or newer. The site has no runtime dependencies. Edit src/recall.txt for the six editorial fields, src/topics.cjs and src/interview.cjs for examples, and src/traces.cjs for algorithm walkthroughs. Keep topic order stable to preserve links. The renderer and navigation live in src/app.js, src/steps.js and src/shell.html.

Run javac -d work outputs/Guide.java then java -cp work Guide with JDK 21. Run the C# file as the sole program in a .NET 10 console project. Each has 68 primary checks, 25 additional cases and six template checks. These illustrative checks do not exhaust all inputs.

For UI regression checks, install jsdom 26 as a development dependency and run node verify.cjs, node verify-transfer.cjs and node verify-labs.cjs and node verify-training.cjs. This checks 68 topics in three modes with mobile and desktop media-query settings. Use a browser to check actual viewport layout.
## Practice and review

Choose **Find pattern** to work from a clue to an approach. Each topic has a practice drill and a template browser. The browser includes 68 starting examples and six additional reusable methods per language. External LeetCode practice links require internet access.

Use **Save** to bookmark a topic. Select **Review** to see saved topics, due items, weaker areas and scheduled reviews. Rate recall after a study attempt. Again is due in ten minutes, Hard in one day, Good in three days and Easy in seven days. Ratings set fixed intervals. Reviews appear in the app without push notifications.

Progress lives in local storage for this browser and site. Open Review → Schedule & data transfer to export JSON or import a backup on another device. Review the number of newer records before merging. The latest edit wins per topic, including bookmark changes. No progress data is committed to the repository.


## Interactive design and audio

Six comparative language lessons, five new design patterns and four low-level design cases extend the original 37 topics. The five SOLID lessons include refactoring choices. Old links and review IDs remain stable.

Open [Parking lot](https://anishb199.github.io/algorithm-fieldbook/#topic48), [Elevator controller](https://anishb199.github.io/algorithm-fieldbook/#topic49), [Vending machine](https://anishb199.github.io/algorithm-fieldbook/#topic50) or [Token bucket](https://anishb199.github.io/algorithm-fieldbook/#topic51). In Quick Recall or Deep Dive, tap classes to inspect responsibilities, step through sequence messages, or send events to the state simulator. Diagrams are simplified teaching models. The runnable examples isolate specific rules.

Listen reads English prose from the active mode and skips source code. Pausing and resuming repeats the current short passage. Speech depends on your browser and device voices. A local English voice is preferred when available. Other voices may use an online speech service. See [MDN SpeechSynthesis](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis). Interview mode reads the answer only after reveal. The automated speech test uses a simulated voice engine.


## Systems, mock interviews and revision

The 16 systems lessons cover [system design](https://anishb199.github.io/algorithm-fieldbook/#topic52), [databases](https://anishb199.github.io/algorithm-fieldbook/#topic56), [networking](https://anishb199.github.io/algorithm-fieldbook/#topic60) and [operating systems](https://anishb199.github.io/algorithm-fieldbook/#topic64). Each exercise models a rule in isolation. PostgreSQL samples in Deep Dive are illustrative and require an appropriate schema.

Mock interview lets you choose a focus, three to eight distinct prompts subject to availability, and a time budget. The timer pauses when the panel closes. Reopen it in the same tab to resume. The timer is advisory. Compare your response with a model answer and rate yourself to schedule reviews. Answer notes are temporary. Closing or refreshing the page ends an unfinished interview.

Revision plan creates a 3-, 7- or 14-day schedule. Each topic is budgeted at five minutes. Check tasks manually after studying. Rebuild the plan when goals or confidence change. The current plan and last eight mock summaries are stored in the browser and excluded from progress exports.
