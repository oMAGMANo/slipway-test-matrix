# slipway-test-matrix

One tiny app per branch, each exercising a different path through Slipway's deploy pipeline —
so you can click through the whole matrix from the dashboard without juggling repos.

Deploy any branch: **+ New app** → this repo's URL → set the **branch** field to the one you want to test.

| Branch | Exercises | Expect |
|---|---|---|
| `dockerfile-node` | Dockerfile detection (the baseline path) | Deploys healthy. `/` and `/health` both respond. |
| `static-site` | Static-site auto-Dockerfile (index.html, no package.json) | Deploys healthy, served by nginx. |
| `railpack-node` | Railpack zero-config build — Node | Deploys healthy with **no Dockerfile in the repo**. |
| `railpack-python` | Railpack zero-config build — Python | Deploys healthy with **no Dockerfile in the repo**. |
| `railpack-go` | Railpack zero-config build — Go | Deploys healthy with **no Dockerfile in the repo**. |
| `slipway-json-custom` | `slipway.json` overriding port + health path | Deploys healthy on a nonstandard port/health path. |
| `no-detection` | Nothing recognizable (just a README) | Deploy **fails immediately** with a clear "could not detect how to build this" error — no Dockerfile, no static markers, Railpack can't ID the stack either. |
| `broken-build` | A build step that fails on purpose | Deploy **fails during build** — build log shows exactly why. Nothing goes live. |
| `crashes-without-env` | Health-check-never-passes (app exits without a required env var) | First deploy times out and fails — app never listens. Set the `REQUIRED_TOKEN` env var and redeploy → succeeds. Tests the write-only env var flow end to end. |
| `wrong-port` | Health-check-never-passes (app listens on the wrong port) | Deploy fails the same way as `crashes-without-env`, but for a different reason — connection refused instead of a health-path 500. If this app already has a healthy version live, confirm that version **stays live and serving** the whole time. |

None of these need real functionality — each is a handful of lines whose only job is to hit one
specific fork in the pipeline (detect → build → run → health-check → route).
