# Task 4 - Hand CSS vs Bootstrap

Two versions of the same gallery page:
- `original/` - my own CSS (untouched copy of Task 1)
- `with-bootstrap/` - rebuilt with container / row / col-12 col-md-6 col-lg-4

## Setup
Bootstrap files are NOT included yet (they need internet once).
Run `./download-bootstrap.sh` (or download manually from getbootstrap.com
and rename to `bootstrap-5.3.3.min.css` and `bootstrap-5.3.3.bundle.min.js`
inside `with-bootstrap/vendor/`).

## Measurements
Chrome DevTools > Network, "Disable cache" ticked, throttling = Slow 3G, hard reload.
Do each three times and use the middle value.

| Version        | Transferred | Load time |
|----------------|-------------|-----------|
| original       | ??? KB      | ??? s     |
| with-bootstrap | ??? KB      | ??? s     |

## Write-up (~150 words)
Write this AFTER you have your numbers. Cover: what Bootstrap gained me
(less CSS of my own, ready-made grid and breakpoints), what it cost
(extra CSS/JS download, which the numbers above show), and whether I would
keep it for a bigger project. Note that the gallery only uses the grid,
so the bundle JS is not even needed here - you can mention that.
