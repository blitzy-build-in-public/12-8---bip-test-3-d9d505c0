# Node.js Hello World HTTP Server Tutorial

A minimal Node.js HTTP server that demonstrates, using only Node's built-in `http` module, one documented endpoint, a catch-all `404` response, one console line per request, `PORT` configuration with validation, and a clean `CTRL+C` shutdown. The entire program is the single file `server.js`. It has no dependencies and uses no framework, middleware or routing library, so nothing beyond the Node.js runtime is needed to run it.

## Prerequisites

Node.js `>=18.0.0`, the version range declared in `engines.node` in `package.json`. Check the installed version with:

```bash
node --version
```

The server uses no API newer than Node.js v18.0.0, so every later release runs it unchanged.

The verification commands below use `curl`, which ships with macOS and most Linux distributions; check for it with `curl --version`.

## Installation

Nothing to install. There are no dependencies, so there is no `npm install` step, no package to download and no lockfile to fetch. There is no build or transpile step either: `server.js` is the file that runs. The program requires only the built-in `http` module that ships with Node.js.

## Running the server

Run either command from the repository root to start the server on port `3000`:

```bash
node server.js
```

```bash
npm start
```

`node server.js` prints:

```text
Server listening on port 3000
```

`npm start` runs `node server.js` for you and prints npm's own banner first, followed by the same line:

```text
> nodejs-tutorial-hello-world@1.0.0 start
> node server.js

Server listening on port 3000
```

The two banner lines are npm's output, printed with a blank line above them; `Server listening on port 3000` is the line the server itself prints.

The terminal is occupied while the server runs: the process keeps serving requests until you stop it. Use a second terminal for the verification commands.

## Verifying the server

`curl` prints only the response body. The documented endpoint:

```bash
curl http://localhost:3000/hello
```

```text
Hello world
```

An undefined path:

```bash
curl http://localhost:3000/invalid
```

```text
Not Found
```

The documented path with a method other than `GET`:

```bash
curl -X POST http://localhost:3000/hello
```

```text
Not Found
```

Add `-i` to `curl` to see the status line and the headers next to the body:

```bash
curl -i http://localhost:3000/hello
```

The parts of that response the server defines are:

```text
HTTP/1.1 200 OK
Content-Type: text/plain
Content-Length: 11

Hello world
```

and for every other method or path:

```text
HTTP/1.1 404 Not Found
Content-Type: text/plain
Content-Length: 9

Not Found
```

Node.js adds `Date` and `Connection` headers to every response, and `Keep-Alive` when the client keeps the connection open. Their values change with each request and each client, so they are not part of the contract above.

Neither body ends with a newline, so the `200` body measures exactly 11 bytes and the `404` body exactly 9:

```bash
curl -s http://localhost:3000/hello | wc -c
```

```text
11
```

A method that is not `GET` on `/hello` is answered `404`, not `405`: a route matches the method and the path together, and any request that does not match both falls through to the catch-all.

The terminal that is running the server prints one line for each request it receives, and the Request log section below describes the three fields that line carries:

```text
2025-01-01T12:00:00.000Z GET /hello
```

### Behaviour reference

| Request | Status | Body |
|---------|--------|------|
| `GET /hello` | `200` | `Hello world` |
| `GET /hello?name=world` | `200` | `Hello world` |
| `HEAD /hello` | `404` | none: a `HEAD` response carries no body |
| `POST /hello` | `404` | `Not Found` |
| `PUT /hello` | `404` | `Not Found` |
| `PATCH /hello` | `404` | `Not Found` |
| `DELETE /hello` | `404` | `Not Found` |
| `GET /hello/` | `404` | `Not Found` |
| `GET /Hello` | `404` | `Not Found` |
| `GET /` and every other path | `404` | `Not Found` |

Path matching is exact and case-sensitive, and a query string is removed before the comparison, which is why `GET /hello?name=world` still answers `200`.

## Request log

The server writes exactly one line to standard output per request, before the request is routed:

```text
2025-01-01T12:00:00.000Z GET /hello
```

The line carries three fields separated by single spaces:

1. A 24-character ISO-8601 UTC timestamp from `Date.prototype.toISOString()`, formatted `YYYY-MM-DDTHH:mm:ss.sssZ`.
2. The HTTP method as sent, for example `GET` or `POST`.
3. The raw request path as sent, including any query string.

Logging happens before routing, so a request answered with `404` is logged exactly like one answered with `200`:

```text
2025-01-01T12:00:00.000Z GET /hello
2025-01-01T12:00:00.001Z GET /invalid
2025-01-01T12:00:00.002Z POST /hello
```

## Stopping the server

Press `CTRL+C` in the terminal that is running the server. From another terminal, send the process the same `SIGINT` signal with `kill -INT` and its process id, which `pgrep -f 'node server.js'` prints.

The server prints:

```text
Received SIGINT: shutting down server on port 3000
Server closed. Exiting with status 0.
```

and the server process exits with status `0` when it was started with `node server.js`. It stops accepting new connections and lets responses already in flight finish. A second `CTRL+C` during the shutdown is ignored, so it cannot interrupt the drain.

When you started the server with `npm start`, `CTRL+C` delivers the `SIGINT` to npm and to the server it runs, which is a process in the same terminal group: the server shuts down exactly as above, prints `Server closed. Exiting with status 0.` and exits with status `0`, while npm itself terminates on that same signal, so the status your shell reports is npm's rather than the server's, a signal-derived status such as `130`.

## Choosing a port

`PORT` is the only configuration input the server reads. When it is not set, the server uses `3000`. Set it to start on a different port:

```bash
PORT=8080 node server.js
```

```text
Server listening on port 8080
```

The accepted range is `1024` to `65535` inclusive, in decimal digits only. A value that is set but invalid is never replaced by the default: the server reports the problem on standard error and exits with status `1` before it binds a socket.

```bash
PORT=abc node server.js
```

```text
Invalid PORT value "abc": PORT must be an integer between 1024 and 65535. Set PORT to a number in that range (for example, PORT=3000) and restart.
```

Exit status `1`. Ports below `1024` are privileged, and the server refuses them without any opt-in flag:

```bash
PORT=80 node server.js
```

```text
Invalid PORT value "80": PORT must be an integer between 1024 and 65535. Set PORT to a number in that range (for example, PORT=3000) and restart.
```

An empty value is set-but-invalid as well, so it is reported rather than defaulted:

```bash
PORT= node server.js
```

```text
Invalid PORT value "": PORT must be an integer between 1024 and 65535. Set PORT to a number in that range (for example, PORT=3000) and restart.
```

Starting a second server on a port that is already in use reports the conflict and exits with status `1`:

```text
Cannot start server: port 3000 is already in use. Stop the process using that port, or start the server with a different PORT (for example, PORT=3001).
```

Any other failure to bind the port reports the error's code, or the error's message when it has no code, and exits with status `1`:

```text
Cannot start server on port 3000: EACCES.
```

## Reachability

The server calls `server.listen(port)` without a host argument, so it binds every network interface. On the machine that runs it, the server is reachable at `http://localhost:<port>`; from another machine, use that machine's host address and the same port. There is no host configuration, because `PORT` is the only input the server reads.
