# Skydive + Codex Workflow Library

An independent, offline prototype with three suggested workflows. Each playbook pairs a practical goal with step-by-step instructions, a reusable starter prompt, and a checklist for human review. The library helps you plan and verify the work. It never runs a prompt or carries out a task.

More from Pristren: [website](https://pristren.com) · [blog](https://pristren.com/blog/).

![Workflow library showing audience filters, search, and illustrated cards for UI review, research, and lesson planning](screenshots/workflow-library.png)

## Quick start

1. Download the repository as a ZIP and extract it, or use a local checkout.
2. Open [`index.html`](index.html) in a modern browser. Keep `styles.css`, `art.js`, and `library.js` beside it.

No installation, build step, server, account, or API key is required. The screenshots are for this README only.

## Choose a playbook

| Playbook | A task to try | What to check yourself |
| --- | --- | --- |
| **Review and revise a UI** · Developers | Reproduce a form error with Skydive, then give Codex one focused change to make. | Replay the keyboard path at two widths, inspect the diff, and review the actual test output. |
| **Write a sourced brief** · Small business | Compare two booking tools for a small salon and draft a one-page recommendation. | Open the cited pages, recalculate costs on the same billing basis, and flag missing terms. |
| **Build a lesson plan** · Educators | Work backward from an exit ticket on equivalent fractions to a timed lesson. | Solve the problem, check the answer key, and rehearse the activities with the available materials. |

## Use the library

- **Find a task.** Choose an audience or **All playbooks**. Press **⌘ K** or **Ctrl K** to focus search. Each term must match the start of a word, regardless of case. Try `UI`, `booking`, or `exit ticket`. Filters and search work together. Clearing the search keeps your audience selection.
- **Read the workflow.** Open a card and use **Goal**, **Steps**, **Prompt**, or **Checks** to jump to a section. Use **Tab** to move through controls and **Esc** to close the reader.
- **Adapt the prompt.** Select **Copy prompt**, paste it into a draft, and replace the bracketed details. For UI review, use the Skydive portion first. Confirm the issue before handing the second portion to Codex. If the browser blocks copying, copy the selected text manually.
- **Verify the result.** Mark each item only after checking it yourself. Closing and reopening a playbook keeps its marks in memory. Use **Reset checks** for a new task in that playbook. Reloading the page clears every checklist.

## A search fix from this build

Codex built the prototype and reported that searching for `UI` could match the middle of `build`. Codex changed search to match word prefixes. The useful regression check is to include **Review and revise a UI** and exclude **Build a lesson plan**.

After the change, Skydive independently searched for `UI` under **All playbooks** and saw only **Review and revise a UI**. With the window about 400 pixels wide, Skydive opened the result and selected **Checks**. This observation concerns the library interface. The three playbooks remain suggested exercises.

![Developer playbook excerpt separating the earlier Codex search report from Skydive’s observation after the fix](screenshots/example-from-this-build.png)

[View the example in the reader at a 400-pixel window width](screenshots/example-400px.png)

## Scope and limitations

OpenAI describes how Skydive can follow spoken or typed instructions in desktop apps in [Meet Skydive](https://openai.com/index/meet-skydive/). This library has no live connection to Skydive or Codex. It does not fetch sources, edit projects, or assess checklist answers.

Search uses English letters and digits. Checklist state stays in the current page and never syncs across tabs or devices. Local browser checks covered Chromium. Safari, Firefox, and screen readers remain unverified.
