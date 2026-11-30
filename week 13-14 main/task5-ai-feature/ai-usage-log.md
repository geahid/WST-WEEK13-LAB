# AI Usage Log - Task 5

(Fill the blanks yourself. The log must describe what REALLY happened,
because the assessment checks it. Delete these brackets when done.)

**Feature:** filter box over the gallery (filter.js)
**Assistant used:** [name + version]
**Date:** [date]

## 1. What I asked
See `prompt.txt` (stack, real markup and constraints included).

## 2. What came back
Summary: a filter.js using querySelectorAll, an input event listener,
`includes()` on the lowercased caption, and a "no results" message.

## 3. API names checked against the docs
| Name | Checked at | Found? |
|------|-----------|--------|
| document.getElementById | MDN | [yes/no] |
| document.querySelectorAll | MDN | [yes/no] |
| NodeList.forEach | MDN | [yes/no] |
| String.prototype.includes | MDN | [yes/no] |
| String.prototype.trim | MDN | [yes/no] |
| HTMLElement.hidden | MDN | [yes/no] |
| "input" event | MDN | [yes/no] |

## 4. What I changed
[e.g. renamed variables, simplified something]

## 5. What I rejected and why
[REQUIRED - at least one. Look at the code or ask the assistant for
alternatives; pick one real suggestion you decided against, e.g. using
innerHTML to rebuild the list (slower, risks XSS), pulling in a library,
or debouncing for only 6 items. Write your own reason.]

## 6. Can I explain every line without the assistant?
[yes/no - read filter.js once out loud before saying yes]
