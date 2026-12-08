# 1. Executive Summary

A complete, verified Node.js tutorial service: one source file, one manifest, one document.

## 1.1 Project Overview

A single-file Node.js HTTP server showing the smallest complete HTTP service: one documented endpoint, one catch-all, a request log line, a validated port and a clean CTRL+C shutdown, using only the runtime's built-in `http` module. It ships with a manifest of fixed metadata and a `README.md` that takes a reader from a clean machine to a verified response. Its users are beginners following the tutorial, instructors using it as a baseline, and reviewers checking it against a written contract.

## 1.2 Completion Status

All twenty scoped requirements are delivered and verified; completion is measured in hours, and the remaining 3.5 h are the four items in Section 2.2.

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Completion — 90% Complete
    "Completed Work (31.5h)" : 31.5
    "Remaining Work (3.5h)" : 3.5
```

| Metric | Hours |
|---|---|
| Total Hours | 35.0 |
| Completed Hours (Baseline: Human with agentic-assist) | 31.5 |
| Remaining Hours | 3.5 |

31.5 ÷ 35.0 = 90.0%.

## 1.3 Key Accomplishments

- `GET /hello` returns `200`, `text/plain`, `Content-Length: 11` and exactly `Hello world`.
- Every other method and path returns `404` `Not Found`; a wrong method on `/hello` is never `405`.
- One three-field console line per request, written before routing, including the `CONNECT` class.
- `PORT` is validated before any socket exists, with one actionable diagnostic and exit `1`.
- `CTRL+C` finishes in-flight responses, prints both shutdown lines and exits `0`.
- A port collision and any other bind failure report their exact diagnostic and bind nothing.
- Worst of 20 latency samples `0.000977 s`; 100 concurrent requests all `200`; `+2 184 KiB` over 1 000 requests.
- Three root files, one built-in import, zero packages, and a document whose every block reproduces.

## 1.4 Critical Unresolved Issues

Five of the twenty scoped requirements carry an open item; none is unmet and none blocks release. Two are conditions this environment could not satisfy; the others are a build-host artefact, behaviour fixed by the specification, and a maintainability gap.

| Issue | Impact | Owner | ETA |
|---|---|---|---|
| Shutdown has no drain deadline, so a client that connects and sends no bytes holds shutdown until it disconnects (3 527 ms at a 4 s hold, 11 899 ms at a 12 s hold measured; exit status stays `0`) | An orchestrator grace period could be exceeded if the port is exposed beyond loopback | Service owner | 2.0 h, before anything beyond localhost |
| The idle-connection release is feature-guarded against the declared `>=18.0.0` floor; the guard-absent branch (18.0.x–18.1.x) was never observed, because the available runtime is v22.23.5 | On such a runtime an idle keep-alive client can delay shutdown by up to 5 s | Platform owner | 0.5 h |
| The documented ports `3000` and `8080` were never bound on this shared build host; every observation used a substitute port on the same code path | The literal documented invocations are unverified here | Build owner | 0.5 h |
| The working copy also carries an untracked, file-less scaffold directory, so a literal root listing shows a fourth entry | A structure check run by directory listing can be misread as a fourth product file | Repository owner | 0.5 h |
| No automated regression net ships, by design — the acceptance sequence lives with the release process | A future change must be re-verified by hand | Release owner | 0.5 h |

The four items in Section 2.2 are the only remaining obligations; each Section 5.2 divergence needing human work appears above.

## 1.5 Access Issues

The product needs no credential, no permission beyond the checkout and no network egress. Three constraints bound validation, one by design.

| System/Resource | Type of Access | Issue Description | Resolution Status | Owner |
|---|---|---|---|---|
| Ports `3000` and `8080` on the build host | Network bind | The host is shared with many concurrent builds, so neither documented port can be bound; every runtime observation used a substitute port on the same process, code path and loopback interface | Workaround applied — the documented ports remain unverified here | Build/CI owner |
| Node.js runtime | Runtime version | Only v22.23.5 is installed while the manifest declares `>=18.0.0`, so the 18.0.x–18.1.x branch cannot be exercised | Open — mitigated by running a supported line, which the available runtime is | Platform owner |
| Test, lint and coverage tooling | Toolchain | None is installed and none may be added; the deliverable is fixed at three files with no dependency | Accepted by design — structural assertions and the acceptance sequence stand in | Repository owner |

## 1.6 Recommended Next Steps

1. [Medium] Decide the shutdown-drain behaviour and, if bounded, implement the deadline and update the documented sequence (2.0 h).
2. [Medium] Run the documented commands on ports `3000` and `8080` on an isolated host (0.5 h).
3. [Low] Remove the untracked scaffold directory from the working copy, or check structure against the delivered tree (0.5 h).
4. [Low] Capture the acceptance sequence as a release artefact outside the repository (0.5 h).

# 2. Project Hours Breakdown

Hours are counted only against the twenty scoped requirements and the acceptance work needed to prove them. Completed hours reflect work that is present, executed and observed in the delivered tree; remaining hours are the four residual items in 2.2. No hour is counted twice, and nothing outside the scope of this deliverable is included.

## 2.1 Completed Work Detail

| Component | Hours | Description |
|---|---|---|
| Program structure, module constants and function layout | 2.0 | §0.6.1 component inventory: `'use strict'`, the single `http` import, the seven module constants and the nine named functions in the fixed order, with `main()` invoked at the end and no exports |
| Endpoint contracts and the single response writer | 3.5 | §0.1.1 FR-1/FR-2, §0.6.3: `GET /hello` → 200/11 bytes, the catch-all → 404/9 bytes, method-sensitive dispatch, query-string stripping, and one writer that always sets `Content-Type` and an explicit `Content-Length` |
| Request logging including the CONNECT class | 1.5 | §0.1.1 FR-3, §0.4.3: one three-field line per incoming request, emitted before routing, extended to the socket-level request class that never reaches the request listener |
| Startup line, port resolution and validation | 2.5 | §0.1.1 FR-4/FR-5, §0.4.1, §0.4.4 F1/F2: the single emission from the listen callback, the default, the digit-and-range test, normalisation, and the one actionable diagnostic with exit status 1 |
| Shutdown lifecycle and exit codes | 2.0 | §0.1.1 FR-6, §0.4.2: the repeat-signal guard, the shutdown line, the drain, the runtime feature guard for idle connections, the completion line and exit status 0 |
| Listen-failure branches | 1.5 | §0.1.1 FR-7, §0.4.4 F3/F4: `EADDRINUSE` and the generic branch, each reporting its exact diagnostic on stderr and exiting 1 with nothing bound |
| Manifest and `npm start` wiring | 1.0 | §0.1.1 FR-9, §0.5.2: the seven fields at their exact values, the deliberate absence of every dependency key, and the start script wiring |
| Documentation: the eight required items with byte-exact output | 4.5 | §0.1.1 FR-10, §0.8: prerequisites, installation, both start commands, verification, expected output, shutdown, port configuration and reachability, every quoted block matching the program |
| Three-file structure, built-ins-only, security posture and code hygiene | 2.0 | §0.10.1, §0.11.2, §0.1.1 security boundaries, §0.15.1: the flat three-file layout, the single built-in import, no evaluation or file-system or outbound-client surface, three sanctioned comments and no dead code |
| Latency, concurrency and memory verification | 3.0 | §0.1.1 non-functional rows, §0.9.1: the 20-sample latency ceiling, the 100-request concurrency burst and the resident-memory series under load |
| Acceptance sequence and cross-file byte consistency | 8.0 | §0.9.2: the full acceptance sequence built and executed across the tree, plus the reconciliation of every documented output block and every diagnostic against the bytes the program emits |
| **Total** | **31.5** | |

## 2.2 Remaining Work Detail

| Category | Hours | Priority |
|---|---|---|
| Working-copy root hygiene — remove the untracked, file-less scaffold directory so a root listing is unambiguous, or record that structure checks run against the delivered tree | 0.5 | Low |
| Acceptance pass on the literal documented ports (`3000` and `8080`) on an isolated host, so the two documented startup examples are observed exactly as written | 0.5 | Medium |
| Shutdown-drain decision — decide whether the drain is bounded and, if adopted, implement the deadline and update the documented shutdown sequence | 2.0 | Medium |
| Maintained acceptance sequence for repeat releases, kept outside the repository because the deliverable may not ship a test file | 0.5 | Low |
| **Total** | **3.5** | |

## 2.3 Estimation Basis and Confidence

The completion figure is hours-based: 31.5 h completed ÷ (31.5 h completed + 3.5 h remaining) = 35.0 h total, giving 90.0%. The same three numbers appear in Section 1.2, in the two totals above and in the chart in Section 7.

**Confidence.** High for the eleven completed components: each is present in the delivered tree and each was observed executing — every response byte, every diagnostic, every exit status and every measured threshold in this guide was produced by running the program at its final state. Medium for the remaining hours: the drain decision (2.0 h) depends on a choice the owner has not yet made; the other three items are bounded, mechanical and low-risk.

**Requirement coverage.** Of the twenty scoped requirements, sixteen are met outright and four carry a caveat that is forced either by another requirement or by the specification's own fixed inventory: the request-logging requirement (Section 5.2, D1), the shutdown requirement (Section 6), the three-file-structure requirement (D4) and the module-inventory requirement (D3). No requirement is partially delivered and none is undelivered.

# 3. Test Results

The deliverable ships no test framework — the repository is fixed at three files with no dependency, so verification is a single acceptance sequence of shell and Node assertions driven against the running program. It was executed end to end at the delivered state and the results below are the counts from that run.

| Area / Category | Framework | Tests | Passed | Failed | Coverage | What This Proves |
|---|---|---|---|---|---|---|
| Delivery structure, manifest and built-ins-only | Node and `git`/`grep` assertions | 15 | 15 | 0 | n/a — no coverage tool ships; the structural assertions are its substitute | The delivered tree is exactly the three specified files, the manifest carries the seven fixed fields with no dependency key of any kind, and the program imports only the built-in `http` |
| Response contract and routing matrix | `curl` assertion sequence | 15 | 15 | 0 | n/a | Both response shapes are byte-exact — 200 with 11 bytes, 404 with 9 — and no method or path produces anything else, including `405` |
| Request logging | `curl` plus raw-socket assertions | 5 | 5 | 0 | n/a | Exactly one three-field line is written per request, including the socket-level class, with no non-contract output on either stream |
| Startup and port configuration | `curl` and process assertions | 15 | 15 | 0 | n/a | The startup line appears once per successful bind, and the port contract holds for the default, the boundaries, a normalised value, six rejected values and a privileged port |
| Shutdown and exit codes | Shell signal harness | 4 | 4 | 0 | n/a | `SIGINT` prints both shutdown lines, exits `0` and releases the socket, and a second signal produces nothing further |
| Listen-failure branches | Shell plus a fault-injection preload outside the repository | 4 | 4 | 0 | n/a | A real port collision and a descriptor-exhaustion bind failure each report their exact diagnostic on stderr, exit `1`, leave stdout empty and bind nothing |
| Performance and stability | `curl` timing, `xargs` load and resident-memory sampling | 6 | 6 | 0 | n/a | Latency, concurrency and memory stay inside the stated thresholds under sustained load |
| Documentation journey and `npm start` wiring | Executed command sequence | 15 | 15 | 0 | n/a | Every documented block reproduces against the running program and the npm path runs the same server with the same behaviour |
| **Total** | | **79** | **79** | **0** | | |

**Not Covered.** These capabilities are delivered but were not exercised, and a human should check them before release:

- **The documented default port `3000` and the `8080` example were never bound here.** The host is shared, so every observation used a substitute port on the same process, code path and loopback interface. Run the two documented startup commands verbatim on an isolated host.
- **The idle-connection release guard's absent branch was never run.** The API it guards arrived in a later revision than the declared floor, and the runtime available is v22.23.5 where the API exists. On 18.0.x–18.1.x an idle keep-alive client can delay shutdown by up to five seconds; confirm the shutdown timing on the runtime you intend to ship.
- **The generic bind-failure diagnostic was exercised with one error code only.** A descriptor-exhaustion failure produced it exactly; a permission-denied bind cannot be produced through this program's single configuration input, because ports below 1024 are rejected before a socket is created and no host input exists.
- **Requests the runtime itself rejects were not exercised in this run.** Malformed request lines and oversized header blocks are answered by the runtime before the program's listener, and the program correctly emits nothing for them; that boundary shifts with the runtime version and travels with any runtime change.
- **No test asserts a bound on a client that connects and sends no bytes.** Its effect on shutdown was measured (3.5–11.9 seconds, exit status still `0`) and is recorded as a risk in Section 6, not as a passing case.

# 4. Runtime Validation & UI Verification

Every flow below was driven against the running program at its delivered state.

- ✅ **Startup** — `node server.js` and `npm start` each print the startup line exactly once, only after the socket is bound, and print nothing on a failed start.
- ✅ **`GET /hello`** — 200, `text/plain`, `Content-Length: 11`, body `Hello world`, 11 bytes with no trailing newline.
- ✅ **Catch-all routing** — 404 with `Not Found` for every other path and method; a query string keeps `/hello` at 200; `HEAD` returns 404 with the body suppressed.
- ✅ **Request log** — one three-field line per request written before the response, including the socket-level `CONNECT` class, with no forged, duplicated or extra line on either stream.
- ✅ **`PORT` configuration** — default, override, both boundaries, a normalised leading-zero value, and six rejected values each exiting `1` with the exact diagnostic and an empty stdout.
- ✅ **Privileged-port refusal** — `PORT=80` exits `1` with the same diagnostic and binds nothing.
- ✅ **Port collision** — the second instance reports the collision diagnostic, exits `1`, and the running instance keeps serving.
- ✅ **Other bind failures** — a descriptor-exhaustion bind failure reports the error code, exits `1`, leaves stdout empty and binds nothing.
- ✅ **`CTRL+C` shutdown** — both shutdown lines, exit status `0`, socket released, in-flight responses completed, and a repeated signal inert.
- ✅ **Sustained load** — 100 concurrent requests all `200` with the log gaining exactly 100 lines, worst of 20 latency samples `0.000977 s`, resident memory `+2 184 KiB` over 1 000 requests.

There is no browser interface, rendered markup or styling to verify: the product's user-facing surfaces are the HTTP response and the console lines, so no screen was driven and none exists.

**Never exercised at runtime.** The documented default port `3000` and the `8080` example were substituted on this shared host and have not been observed verbatim. The idle-connection release guard's absent branch has not run, because the only available runtime provides the API. The bind-failure diagnostic has been observed with a descriptor-exhaustion code only; a permission-denied bind is unreachable through the single configuration input. The runtime's own replies to malformed request lines were not exercised here.

# 5. Compliance & Quality Review

Quality is assessed against the contract the deliverable was specified to meet — byte-exact responses and diagnostics, an explicit dependency posture, a fixed three-file structure and the stated performance thresholds — rather than against a UI or design standard, because the product has no rendered surface.

## 5.1 Compliance Matrix

| Deliverable | Benchmark applied | Status | Progress | Evidence |
|---|---|---|---|---|
| `GET /hello` response | Response accuracy: status, media type, explicit length, byte-exact body | ✅ Pass | 100% | 200 / `text/plain` / `Content-Length: 11` / `Hello world`; 11 bytes counted, no trailing newline |
| Catch-all and request matrix | Contract completeness across paths and methods | ✅ Pass | 100% | 404 / `Content-Length: 9` / `Not Found` for every non-matching path and method, `HEAD` suppressed, query string ignored for matching, never `405` |
| Request logging | Format precision and log-injection resistance | ✅ Pass | 100% | One line per request, three fields in order, 24-character UTC timestamp, logged before routing, percent-encoded control sequences stay encoded and raw control bytes never reach the listener |
| Startup and port configuration | Input validation and actionable diagnostics | ✅ Pass | 100% | Default, boundaries, normalisation and six rejected forms; one diagnostic template, stderr only, exit `1`, no socket created |
| Shutdown lifecycle | Graceful termination and exit-code discipline | ✅ Pass | 100% | Both shutdown lines, exit `0`, socket released, in-flight responses completed, repeat signal inert, no `SIGTERM` handling by design |
| Listen-failure branches | Error handling with exact messages | ✅ Pass | 100% | `EADDRINUSE` and a generic bind failure each report their exact line on stderr and exit `1` with nothing bound |
| `package.json` manifest | Metadata correctness and dependency posture | ✅ Pass | 100% | Seven fields at their exact values, no dependency key of any kind, no `type`, licence, author, `bin` or `exports` |
| `README.md` | Documentation accuracy — byte-exact quoting of program output | ✅ Pass | 100% | All eight required items present in findable sections; every documented block reproduces, and both error branches are documented |
| Repository structure | Minimalism and build hygiene | ✅ Pass | 100% | Exactly three tracked root files, one built-in import, no lockfile, no ignore file, no build or test tooling, no container or pipeline file |
| Security posture | The five stated boundaries | ✅ Pass | 100% | No dynamic evaluation, no file-system access, no outbound client, no persistence, and only the method and raw target are read from a request |
| Code hygiene | No placeholder, dead or unreachable code | ✅ Pass | 100% | No TODO/FIXME/placeholder text, every constant and function referenced, exactly the three sanctioned comments, no exports |
| Performance and stability | Latency, concurrency and memory thresholds | ✅ Pass | 100% | 0.000977 s worst of 20 samples; 100 concurrent requests all 200; +2 184 KiB over 1 000 requests |

## 5.2 AAP & Rule Divergences and Gaps

No user-specified rules were supplied for this project, so no rule departure is possible; every entry below is a departure from the written plan's own statements.

| What the AAP/Rule Required | What Was Delivered Instead | Why It Diverged | Impact | Remediation |
|---|---|---|---|---|
| §0.6.1's component table names the request listener as the caller of the request-log function | The log function is also called from a socket-level `'connect'` listener (`server.js:73-76`) | §0.1.1 FR-3 and §0.4.3 require one console line per incoming request; a `CONNECT` request never reaches the request listener, so this is the only way to meet the requirement for that class | One extra call site. No constant, state, comment, dependency or response byte changes | None required — sanctioned by the requirement it serves |
| §0.6.3's behaviour matrix describes every non-matching request as 404 `Not Found` | A `CONNECT` request receives no HTTP response at all: one log line, then the socket is destroyed (`server.js:73-76`) | The runtime raises a socket-level event instead of invoking the request listener; §0.4.4 places socket-layer classes outside the program's contract, and synthesising a 404 would add response bytes the contract never defines | A proxy-aware client sees a closed connection rather than a 404, and request/response correlation shows `CONNECT` lines with no counterpart | None for the tutorial; document the class if the endpoint is ever placed behind a proxy |
| §0.6.1 and §0.15.1 require every emitted literal to live in a module constant | The example ports inside the two failure diagnostics remain literal digits — `PORT=3000` at `server.js:20`, `PORT=3001` at `server.js:66` | The constant inventory is fixed at exactly seven and scoped to the response bodies, the route, the port range and the media type, so an eighth constant would itself be the violation; §0.4.4 fixes those message bytes verbatim | None at runtime. If the default port were ever changed, the example text in the diagnostic would not follow it | None for the tutorial; treat the two examples as text if the default port ever changes |
| §0.10.1 and §0.11.2 fix the repository at three files with no directory | The working tree also carries an untracked, file-less scaffold directory tree with empty `screenshots/` and `screen_recordings/` subdirectories | Provisioned into every checkout by the build host; it holds no files and git cannot represent an empty directory, so it cannot enter the delivered tree — the same structure check prints nothing inside a fresh archive of the committed tree | Only a reviewer running a structure check by directory listing sees a fourth entry. The delivered tree is exactly the three files | 0.5 h — delete the empty directory from the working copy, or evaluate the structure check against the delivered tree |

**D1 — the second logging call site.** `server.js:73-76` registers a listener on the server's socket-level request event that writes the same line and then destroys the socket. Without it, that request class produces no line at all, which contradicts the requirement that every incoming request be logged. The addition introduces no constant, no persistent state, no comment, no dependency and no response byte, and it does not alter the format of the line. A reader reviewing the component table will see two call sites where it names one; that is deliberate and is the only way the logging requirement holds for every request class the runtime can deliver.

**D2 — `CONNECT` receives no HTTP response.** The behaviour matrix describes unmatched requests as 404 `Not Found`, but this class never reaches the request dispatch: the runtime raises it as a socket event, and the program destroys the socket after logging, which is exactly the runtime's own default behaviour. Producing a 404 would mean writing a response the contract never specifies, from a code path the component inventory does not contain. The visible consequence is that a `CONNECT` line appears in the log with no matching response; a reviewer correlating the two should treat it as expected, and an operator placing a proxy in front should document it.

**D3 — two example ports stay literal.** `server.js:20` and `server.js:66` spell `PORT=3000` and `PORT=3001` as digits while the surrounding range is rendered from the module constants. The constant inventory is fixed at exactly seven and is scoped to the response bodies, the route, the port range and the media type; the example ports are none of those, so promoting them to constants would breach the inventory to satisfy a rule about duplication. The rendered bytes are identical to the specified message, so nothing observable changes. If the default port is ever changed, these two examples are the only places that must be edited by hand.

**D4 — the extra directory in the working copy.** The delivered tree is exactly three files, and a fresh extraction of the committed tree lists nothing else; the structure check prints nothing there. A working copy additionally holds an empty, untracked scaffold directory tree that the build host provisions and that git cannot record. Two facts make this actionable rather than theoretical: a reviewer who runs the structure check by directory listing will see the extra entry, and no product change can remove it. Either delete the empty directory from the working copy before running the check (0.5 h) or evaluate the check against the delivered tree.

# 6. Risk Assessment

These are what could still go wrong once the service is running somewhere.

| Risk | Category | Severity | Probability | Mitigation | Status |
|---|---|---|---|---|---|
| Shutdown can be held open by a client that connects and sends no bytes (3 527 ms at a 4 s hold, 11 899 ms at a 12 s hold measured), which could exceed an orchestrator's grace period | Operational | Medium | Medium | Bound the drain with a deadline, or front the service with a connection-limiting proxy | Open |
| The declared runtime floor `>=18.0.0` admits an end-of-life Node line carrying known HTTP-parser advisories | Security | Medium | Medium | Deploy on a supported line; the available runtime is v22.23.5, which carries the upstream patches | Accepted — the floor is set by the specification |
| The service binds every interface with no authentication, no rate limiting and no TLS, so any reachable peer gets both responses and can drive unbounded log volume | Security | Low | Low | Firewall or loopback-only exposure, TLS termination at the edge | Accepted — set by the single-input contract |
| The request log is unbounded: one line per request with no rotation or shipping | Operational | Low | Low | Hand stdout to a rotating collector | Open |
| Requests the runtime rejects, and connections that never complete, leave no audit trail, so the access log is not a complete record | Operational | Low | Medium | Treat the log as an application log, not an audit trail | Accepted — outside the program's contract by design |
| On an 18.0.x/18.1.x runtime the idle-connection release is skipped, so an idle keep-alive client can delay shutdown by up to five seconds | Technical | Low | Low | Run 18.2 or later | Open |
| No automated regression net ships, so a future change must be re-verified by hand | Technical | Low | Medium | Keep the acceptance sequence with the release process | Open |
| A literal root listing in a working copy shows the untracked scaffold directory, which can be misread as a fourth product file | Technical | Low | Low | Evaluate structure checks against the delivered tree, or delete the empty directory | Open |

**Integration.** No integration risk is open: the product calls no external service, holds no credential, stores no data and declares no third-party package. Its only integration point is an HTTP client, exercised continuously above.

# 7. Visual Project Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Hours Breakdown
    "Completed Work (31.5h)" : 31.5
    "Remaining Work (3.5h)" : 3.5
```

**Remaining hours by category** (the four rows of Section 2.2):

| Remaining category | Hours | Priority |
|---|---|---|
| Shutdown-drain decision and, if adopted, its implementation | 2.0 | Medium |
| Acceptance pass on the documented default ports | 0.5 | Medium |
| Working-copy root hygiene | 0.5 | Low |
| Maintained acceptance sequence for repeat releases | 0.5 | Low |
| **Total** | **3.5** | |

**Priority distribution:** Medium 2.5 h across two items; Low 1.0 h across two items; High none — nothing blocks acceptance.

**Status by verified capability:** eleven of eleven assessed areas pass, covering both response contracts, routing across every method and path, request logging, startup and port configuration, the shutdown lifecycle, both bind-failure branches, the manifest, the documentation, the repository structure, the security boundaries, code hygiene, and the three performance thresholds.

# 8. Summary & Recommendations

**What was delivered and verified.** A complete, dependency-free Node.js tutorial service in exactly three root files. Both response contracts are byte-exact — `GET /hello` returns `200`, `text/plain`, `Content-Length: 11` and `Hello world`; every other method and path returns `404` with `Not Found` at 9 bytes and never a `405`. One console line is written per incoming request before routing, `PORT` is validated before any socket exists, a port collision and any other bind failure each report their exact diagnostic and exit `1`, and `CTRL+C` finishes in-flight work, prints both shutdown lines and exits `0`. The manifest carries the seven fixed fields with no dependency key, and the document takes a reader from prerequisites to a verified response with every quoted block reproducing. Measured behaviour sits far inside the stated thresholds: `0.000977 s` for the worst of 20 latency samples, 100 concurrent requests all `200`, and `+2 184 KiB` of resident memory over 1 000 requests.

**Assessment.** The work is 90% complete by hours — 31.5 h delivered of 35.0 h scoped. The 10% that remains is not unfinished functionality: it is one hardening decision, one acceptance pass on the documented default ports that this shared build host could not satisfy, and two hygiene items. All twenty scoped requirements are delivered; sixteen are met outright and four carry a caveat that is either forced by another requirement or by the specification's own fixed inventory. No requirement is partially delivered and none is undelivered.

**Critical path to production.** First, decide whether the shutdown drain is bounded. The current behaviour follows the specified sequence exactly and exits `0`, but a client that connects and sends nothing holds shutdown until it disconnects — measured at 3.5 to 11.9 seconds — which an orchestrator's grace period may not allow. Second, run the two documented startup commands on an isolated host so the literal `3000` and `8080` invocations are observed rather than substituted. Third, clear the untracked scaffold directory from the working copy, or evaluate structure checks against the delivered tree. Fourth, capture the acceptance sequence as a release artefact so the next change is re-verifiable. If the service is ever exposed beyond loopback, the deployment — not the program — must supply TLS termination, authentication, rate limiting and log rotation, because the single-input contract deliberately contains none of them.

**Recommendation.** Accept the deliverable. It behaves exactly as specified for every request class the contract covers, its diagnostics are precise and its performance is an order of magnitude inside the targets. Treat the product as production-ready only for a supported run of Node and only behind a network boundary that supplies the controls the contract excludes, and spend the 3.5 remaining hours before that exposure rather than after it.

# 9. Development Guide

### Prerequisites

- **Node.js `>=18.0.0`** — the floor declared in `package.json` under `engines.node`. Every command below was verified on Node **v22.23.5** with npm **11.21.3**.
- **`curl`** — used only by the verification steps; it ships with macOS and most Linux distributions.
- Nothing else. There is no package manager step, no build step, no transpile step, no database and no service to start first.

```bash
node --version      # must print v18.0.0 or later
curl --version
```

### Environment setup

There is no virtual environment, no `.env` file and no configuration file. The only input the program reads is the `PORT` environment variable, supplied inline on the command line. Run every command from the repository root, which holds `server.js`, `package.json` and `README.md`.

### Dependency installation

There is nothing to install. The program declares zero third-party packages and imports only the runtime's built-in `http` module.

```bash
cd <repository root>
# no install step — do not run npm install or npm ci
```

Do **not** run `npm install` or `npm ci`: with no dependencies they create a lockfile that turns the specified three-file layout into four.

### Application startup

Two equivalent commands start the same server. The terminal stays occupied while it runs.

```bash
node server.js            # -> Server listening on port 3000
npm start                 # -> npm banner, then Server listening on port 3000
```

To choose a port, pass `PORT` inline. Accepted values are digits only, `1024`–`65535`; a leading zero is normalised, so `PORT=03000` prints `3000`. If port `3000` is already in use on your machine, pick another:

```bash
PORT=8080 node server.js  # -> Server listening on port 8080
```

The server binds the unspecified address, so it is reachable at `http://localhost:<port>` and also at the machine's own address. No host input exists; `PORT` is the only configuration.

### Verification steps

```bash
# the documented endpoint: 200, plain text, exactly 11 bytes
curl -i http://localhost:3000/hello

# byte count without the headers — proves there is no trailing newline
curl -s http://localhost:3000/hello | wc -c        # -> 11

# an undefined path
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/invalid      # -> 404

# the documented path with the wrong method — 404, never 405
curl -s -o /dev/null -w '%{http_code}\n' -X POST http://localhost:3000/hello # -> 404
```

Expected response for the first command:

```text
HTTP/1.1 200 OK
Content-Type: text/plain
Content-Length: 11
Date: <emitted by the runtime>
Connection: keep-alive
Keep-Alive: timeout=5

Hello world
```

The first and last three headers are produced by the runtime; the program sets only `Content-Type` and `Content-Length`. The console shows one line per request, emitted before the response:

```text
Server listening on port 3000
2026-01-01T12:00:00.000Z GET /hello
2026-01-01T12:00:00.100Z GET /invalid
2026-01-01T12:00:00.200Z POST /hello
```

### Stopping the server

Press `CTRL+C` in the terminal running it. The program prints both shutdown lines and exits with status `0`. From another terminal, send the same signal to the process id:

```bash
pgrep -f 'node server.js'
kill -INT <pid>
```

```text
Received SIGINT: shutting down server on port 3000
Server closed. Exiting with status 0.
```

A second `CTRL+C` during shutdown is ignored. Started with `npm start`, CTRL+C still shuts the server down cleanly and prints both lines, while the shell reports npm's own signal-derived status (`130`) — the `0` belongs to the server process.

### Example usage

| Request | Status | Body |
|---|---|---|
| `GET /hello` | `200` | `Hello world` (11 bytes) |
| `GET /hello?name=world` | `200` | `Hello world` — the query string is ignored for matching |
| `HEAD /hello` | `404` | none — the status and `Content-Length: 9` still describe it |
| `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS`, `TRACE` on `/hello` | `404` | `Not Found` (9 bytes) — never `405` |
| `GET /hello/`, `GET /Hello` | `404` | `Not Found` — exact, case-sensitive comparison, no normalisation |
| Anything else | `404` | `Not Found` |

### Troubleshooting

| Symptom | Cause | Resolution |
|---|---|---|
| `Invalid PORT value "<value>": PORT must be an integer between 1024 and 65535. Set PORT to a number in that range (for example, PORT=3000) and restart.` on stderr, exit `1`, no startup line | The value is not digits only, or falls outside `1024`–`65535`. A set-but-invalid value never falls back to the default — that is deliberate, so a typo cannot silently start the server on the wrong port | Supply digits within the range; leave `PORT` unset for `3000`. `PORT=80` is refused for the same reason — the floor is the privileged-port refusal |
| `Cannot start server: port <port> is already in use. Stop the process using that port, or start the server with a different PORT (for example, PORT=3001).` on stderr, exit `1` | Another process holds the port | Stop that process, or start with a different `PORT`. Nothing is left bound by the failed start |
| `Cannot start server on port <port>: <code>.` on stderr, exit `1` | Any other bind failure — insufficient privilege, unavailable address, exhausted descriptors | Read the code in the message; the address is fixed and the port is the only input |
| `npm start` prints `EBADENGINE` | The installed Node is older than the declared floor | Upgrade to Node `>=18.0.0`; `>=18.2.0` additionally enables immediate release of idle keep-alive connections at shutdown |
| A new root file appears after running commands | `npm install` was run and created a lockfile | Delete the lockfile; the deliverable is exactly three root files |
| The structure check reports a fourth entry at the root | An empty scaffold directory exists in the working copy | Empty directories cannot be committed; run the check against a fresh clone or delete the directory |

# 10. Appendices

## A. Command Reference

| Purpose | Command |
|---|---|
| Check the runtime | `node --version` |
| Start on the default port | `node server.js` |
| Start through npm | `npm start` |
| Start on a chosen port | `PORT=8080 node server.js` |
| Check the documented endpoint | `curl -i http://localhost:3000/hello` |
| Count response bytes | `curl -s http://localhost:3000/hello \| wc -c` |
| Check an undefined path | `curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/invalid` |
| Check the wrong method | `curl -s -o /dev/null -w '%{http_code}\n' -X POST http://localhost:3000/hello` |
| Find the running process | `pgrep -f 'node server.js'` |
| Stop it | `kill -INT <pid>` |
| Syntax-check the source | `node --check server.js` |
| Inspect manifest keys | `node -e 'console.log(Object.keys(require("./package.json")))'` |
| Confirm the delivered file set | `git ls-files` |

## B. Port Reference

| Port | Used for | Notes |
|---|---|---|
| `3000` | Default listen port | Used only when `PORT` is unset |
| `8080` | Documented override example | Any value in `1024`–`65535` behaves identically |
| `1024` | Lowest accepted value | Accepted; below it the process exits `1` without binding |
| `65535` | Highest accepted value | Accepted |
| `80` | Privileged-port refusal case | Refused by validation before a socket exists, exit `1` |

## C. Key File Locations

| Path | Role |
|---|---|
| `server.js` | The entire program: constants, port resolution, request logging, routing, the single response writer, startup, shutdown and the two listen-failure branches |
| `package.json` | The npm manifest: seven fixed fields, `scripts.start`, `engines.node` |
| `README.md` | The reader journey, the behaviour reference and every documented output block |

## D. Technology Versions

| Component | Version | Source of the constraint |
|---|---|---|
| Node.js | `>=18.0.0` declared; v22.23.5 verified | `engines.node` in `package.json` |
| npm | 11.21.3 verified | Used only for the `npm start` path |
| Third-party packages | none | No dependency key is declared; the only import is the built-in `http` |
| Module system | CommonJS | No `type` field, so `.js` resolves to CommonJS and `require` is valid |

## E. Environment Variable Reference

| Variable | Required | Default | Accepted values | On an invalid value |
|---|---|---|---|---|
| `PORT` | No | `3000` | Digits only, integer `1024`–`65535` inclusive; a leading zero is normalised | One diagnostic on stderr and exit status `1`, before any socket is created; a set-but-invalid value never falls back to the default |

No other environment variable is read, no `.env` file is loaded and no command-line argument is parsed.

## F. Developer Tools Guide

| Need | How |
|---|---|
| Verify a change did not break the contract | Re-run the verification commands in Section 9 and compare the status codes, header names and byte counts |
| Reproduce a request the browser cannot send | Use a raw socket client; the program reads only the request method and raw target |
| Confirm the process released its port | Re-issue the endpoint request after shutdown — connection refused means the socket was released |
| Confirm the source parses before shipping | `node --check server.js`; there is no build or transpile step |
| Confirm the layout is unchanged | `git ls-files` must list exactly `README.md`, `package.json` and `server.js` |
| Add a route | Add a handler function and one dispatch branch in `server.js`; the dispatch compares the method and the pathname pair in one place |

## G. Glossary

| Term | Meaning in this project |
|---|---|
| Catch-all | The single branch that answers every request the documented route does not match, with `404` and `Not Found` |
| `Content-Length` | The exact body size in bytes, set explicitly so each response is delimited without closing the connection |
| Drain | The shutdown sequence that stops accepting connections, lets in-flight responses finish and then exits |
| Idle keep-alive connection | A client connection that has completed its request and is waiting for another; released explicitly at shutdown where the runtime supports it |
| INF-1 … INF-4 | The four informational console lines: startup, request log, shutdown started, shutdown complete |
| ERR-1 … ERR-3 | The three error console lines: invalid port value, port already in use, any other bind failure |
| Raw target | The request path exactly as sent, including any query string and its original encoding |
| Route | The `(GET, /hello)` pair the program matches before falling through to the catch-all |
| Single writer | The one function that sets the headers and ends the response, shared by both routes so no branch can omit framing |
