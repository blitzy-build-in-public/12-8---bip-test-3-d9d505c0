'use strict';

const http = require('http');

const DEFAULT_PORT = 3000;
const MIN_PORT = 1024;
const MAX_PORT = 65535;
const HELLO_PATH = '/hello';
const HELLO_BODY = 'Hello world';
const NOT_FOUND_BODY = 'Not Found';
const CONTENT_TYPE = 'text/plain';

function resolvePort(rawValue) {
  if (rawValue === undefined) {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue);
  if (!/^\d+$/.test(rawValue) || port < MIN_PORT || port > MAX_PORT) {
    throw new Error(`Invalid PORT value "${rawValue}": PORT must be an integer between ${MIN_PORT} and ${MAX_PORT}. Set PORT to a number in that range (for example, PORT=3000) and restart.`);
  }

  return port;
}

function logRequest(req) {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
}

function sendText(res, statusCode, body) {
  // Content-Length is set explicitly because a response carrying neither Content-Length nor chunked encoding is delimited only by closing the connection.
  res.writeHead(statusCode, {
    'Content-Type': CONTENT_TYPE,
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
}

function handleHello(res) {
  sendText(res, 200, HELLO_BODY);
}

function handleNotFound(res) {
  sendText(res, 404, NOT_FOUND_BODY);
}

function requestListener(req, res) {
  logRequest(req);

  // A query string is stripped before matching so it cannot push a visitor off the documented endpoint.
  const pathname = req.url.split('?')[0];

  if (req.method === 'GET' && pathname === HELLO_PATH) {
    handleHello(res);
    return;
  }

  handleNotFound(res);
}

function startServer(port) {
  const server = http.createServer(requestListener);

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Cannot start server: port ${port} is already in use. Stop the process using that port, or start the server with a different PORT (for example, PORT=3001).`);
    } else {
      console.error(`Cannot start server on port ${port}: ${err.code || err.message}.`);
    }
    process.exit(1);
  });

  server.on('connect', (req, socket) => {
    logRequest(req);
    socket.destroy();
  });

  server.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });

  return server;
}

function registerShutdownHandler(server, port) {
  let shuttingDown = false;

  process.on('SIGINT', () => {
    if (shuttingDown) {
      return;
    }
    shuttingDown = true;

    console.log(`Received SIGINT: shutting down server on port ${port}`);

    server.close(() => {
      console.log('Server closed. Exiting with status 0.');
      process.exit(0);
    });

    // closeIdleConnections arrived in Node v18.2.0 while the declared floor is v18.0.0, where an idle keep-alive socket would hold the process for up to keepAliveTimeout before the close callback runs.
    if (typeof server.closeIdleConnections === 'function') {
      server.closeIdleConnections();
    }
  });
}

function main() {
  let port;
  try {
    port = resolvePort(process.env.PORT);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }

  const server = startServer(port);
  registerShutdownHandler(server, port);
}

main();
