<p align="center">
<img src="https://github.com/lfortin/node-cgi-core/blob/master/images/logo.jpg?raw=true" height="120">
</p>

<h1 align="center">
cgi-core
</h1>
<p align="center">
A lightweight, zero-dependency middleware for hosting <a href="https://github.com/lfortin/node-cgi-core/blob/master/docs/sample-scripts.md" target="_blank">CGI scripts</a> with HTTP/1.1 support. Aims to support The Common Gateway Interface (CGI) Version 1.1 as defined in <a href="https://www.ietf.org/rfc/rfc3875.html" target="_blank">RFC 3875</a>.<br>
<br>
Released under the <a href="https://opensource.org/license/mit" target="_blank">MIT License</a>.
</p>

[![NPM version](https://img.shields.io/npm/v/cgi-core?color=2dc322&label=)](https://npmx.dev/package/cgi-core)
[![Node.js (install and test)](https://github.com/lfortin/node-cgi-core/actions/workflows/node.js.yml/badge.svg?event=push)](https://github.com/lfortin/node-cgi-core/actions/workflows/node.js.yml)
[![Socket Badge](https://badge.socket.dev/npm/package/cgi-core)](https://socket.dev/npm/package/cgi-core)

## Features

- ⚡ Zero dependency — no external packages required
- 🌐 Full HTTP/1.1 support
- 🧩 Simple middleware for handling CGI routes
- 🛠️ Run from the CLI or embed directly in Node.js apps
- ⚙️ Supports CGI scripts in any language (Perl, Python, Bash, Node.js, etc.)
- 🔧 Fully configurable: timeouts, chunk sizes, environment variables, and more
- 📜 Custom error/status pages per HTTP status code
- 🛡️ Built-in path sanitization and error handling for safer execution

## Why cgi-core?

Use `cgi-core` when you need:

- ✅ **A quick, local solution for hosting CGI scripts** — Ideal for development environments or testing legacy scripts without setting up a full web server.
- 🚀 **An alternative to Apache for CGI hosting** — Lightweight and easier to configure, especially when you don’t need the full overhead of traditional web servers.
- 🔗 **Seamless integration of legacy CGI scripts in modern Node.js apps** — Embed CGI support directly in a Node.js or Express HTTP server, without external dependencies.

Whether you're debugging old Perl or Python scripts, prototyping a local CGI tool, or maintaining legacy infrastructure, `cgi-core` gives you a simple, modern, and flexible way to run CGI — all in pure Node.js.

## Getting Started

Install the latest stable version of `cgi-core`:

```bash
npm install cgi-core
```

Then, start a CGI server:

```bash
npx cgi-server --filePath ./cgi-bin
```

## Basic Usage

Here’s an example of how to set up a CGI server with `cgi-core`:

```javascript
import { createServer } from "node:http";
import { createHandler } from "cgi-core";

// create a http server that handles CGI requests under the url path /cgi-bin

const handler = createHandler({
  urlPath: "/cgi-bin",
  filePath: "./cgi-bin",
  extensions: {
    "/usr/bin/perl": ["pl", "cgi"],
    "/usr/bin/python3": ["py"],
    "/usr/local/bin/node": ["js", "node"],
  },
  debugOutput: false,
});

const app = createServer(async (req, res) => {
  const requestHandled = await handler(req, res);

  if (!requestHandled) {
    // here, handle any routing outside of urlPath === '/cgi-bin'
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("outside of urlPath");
  }
});
app.listen(3000);
```

Usage example using [Express](https://github.com/lfortin/node-cgi-core/blob/master/docs/express.md).

## Configuration options

### urlPath

Base url for routing.

- Usage: CLI argument, JSON config file, programmatic API
- Default: `'/cgi-bin'`

### filePath

File path where the CGI scripts are located. It is strongly advised to set a value for `filePath` (example: `'./cgi-bin'`).

- Usage: CLI argument, JSON config file, programmatic API
- Default: `process.cwd()`

### extensions

Object containing file extension values for given interpreter paths. If no interpreter path is found for a file extension, the CGI script will be called as a standalone executable.

- Usage: JSON config file, programmatic API
- Default:

```javascript
// on POSIX systems
{
  "/usr/bin/perl": ["pl", "cgi"],
  "/usr/bin/python3": ["py"],
  "/usr/local/bin/node": ["js", "node"]
}

// on Windows systems
{
  "perl": ["pl", "cgi"],
  "python": ["py"],
  "node": ["js", "node"]
}
```

> **Note:** On Windows, using an **absolute path** for the interpreter (e.g., `C:\Program Files\Perl\perl.exe`) is recommended for **better performance and reliability**. Relative paths (like `perl`) require shell resolution, which adds overhead and may fail in certain environments.

### indexExtension

File extension to lookup for an index CGI script in any given directory.

- Usage: CLI argument, JSON config file, programmatic API
- Default: `'js'`

### debugOutput

Set to `true` to enable debug output.

- Usage: CLI argument, JSON config file, programmatic API
- Default: `false`

### logRequests

Set to `true` to print HTTP request logs to STDOUT.

- Usage: CLI argument, JSON config file, programmatic API
- Default: `false`

### maxBuffer

Size of the allowed HTTP request and response payloads in bytes.

- Usage: CLI argument, JSON config file, programmatic API
- Default: `2 * 1024 * 1024` (2 MB)

### requestChunkSize

Size of the HTTP request payload data chunks in bytes, used for internal buffering when reading request data.

- Usage: CLI argument, JSON config file, programmatic API
- Default: `32 * 1024` (32 KB)

### responseChunkSize

Size of the HTTP response payload data chunks in bytes, applicable when `Transfer-Encoding: chunked` is used. If `Content-Length` is set, chunking is disabled, and the response is sent as a single block.

- Usage: CLI argument, JSON config file, programmatic API
- Default: `32 * 1024` (32 KB)

### requestTimeout

Timeout delay for the HTTP request in milliseconds. If the request takes longer than the specified time, the server will respond with a `504 Gateway Timeout` error. Set to `0` to disable the request timeout.

- Usage: CLI argument, JSON config file, programmatic API
- Default: `30000` (30 seconds)

### statusPages

Object containing custom HTTP response payloads per status code.

- Usage: JSON config file, programmatic API
- Default: `{}`

```javascript
// Example:
{
  404: {
    content: `<html>
                <body>404: File not found</body>
              </html>`,
    contentType: "text/html"
  },
  500: {
    content: `<html>
                <body>500: Internal server error</body>
              </html>`,
    contentType: "text/html"
  }
}
```

### env

Object containing custom environment variables to pass to the CGI scripts.

- Usage: programmatic API
- Default: `{}`

```javascript
// Example:
{
  SERVER_ADMIN: "admin@example.com",
  ANOTHER_VAR: "another value"
}
```

An updater function can also be passed to the `env` option to update the environment variables on each request. It gets the environment variables object and the incoming HTTP request as arguments.

```javascript
// Example:
(env, req) => {
  return {
    SERVER_ADMIN: "admin@example.com",
    ANOTHER_VAR: "another value",
    VALUE_FROM_REQUEST: req.headers["x-custom-header"],
  };
}
```

### trustProxy

Set to `true` to trust proxy-related HTTP headers (`X-Forwarded-For`, `X-Forwarded-Proto`, and `Host`). This affects CGI environment variables such as:

`REMOTE_ADDR` and `REMOTE_HOST` — will use the leftmost IP in `X-Forwarded-For`

`HTTPS` — will be `"on"` if `X-Forwarded-Proto` is `"https"`

`SERVER_NAME` and `SERVER_PORT` — will be parsed from the `Host` header

- Usage: CLI argument, JSON config file, programmatic API
- Default: `false`

> ⚠️ **Important:** Only enable this if you are **running behind a trusted reverse proxy** (like Nginx or a load balancer). Enabling `trustProxy` when exposed to the public internet can allow **header spoofing** by clients.

## Start a CGI Server from the Command Line

The command `cgi-server` can be used to run an HTTP server to serve CGI scripts.

```bash
npx cgi-server --port 3001 --urlPath /cgi-bin --filePath ./cgi-bin
```

Calling `cgi-server` without flags will automatically look for `cgi-core.config.json` 
in the current directory, falling back to defaults if the file is not found.

```bash
npx cgi-server
```

### Available arguments

```
  -h, --help                    Display help
  -v, --version                 Display cgi-core version string
  -c, --config <file>           Load settings from a JSON config file

  --urlPath <urlPath>           Set base url path for routing
  --filePath <filePath>         Set file path where the CGI scripts are located
  -p, --port <port>             Set the port to listen on

  --indexExtension <extension>  Set file extension to lookup for index files
  --maxBuffer <bytes>           Set the allowed HTTP request and response payloads size in bytes
  --requestChunkSize <bytes>    Set the HTTP request payload data chunks size in bytes
  --responseChunkSize <bytes>   Set the HTTP response payload data chunks size in bytes
  --requestTimeout <ms>         Set the HTTP request timeout delay in milliseconds
  --trustProxy                  Trust proxy headers (X-Forwarded-For, etc.)

  -d, --debugOutput             Output errors for HTTP status 500
  -l, --logRequests             Log HTTP requests to STDOUT
```

## Supported CGI environment variables

In addition to the standard HTTP-related variables, the following CGI environment variables are supported:

```
AUTH_TYPE
CONTENT_LENGTH
CONTENT_TYPE
GATEWAY_INTERFACE
HTTPS
PATH
PATH_INFO
QUERY_STRING
REMOTE_ADDR
REMOTE_HOST
REMOTE_PORT
REMOTE_USER
REQUEST_METHOD
REQUEST_URI
SCRIPT_FILENAME
SCRIPT_NAME
SERVER_NAME
SERVER_PORT
SERVER_PROTOCOL
SERVER_SOFTWARE
```

## 🔁 Using a Reverse Proxy (e.g., Nginx)

While `cgi-core` is capable of serving CGI scripts directly over HTTP/1.1, it's often recommended to use a **reverse proxy** like **Nginx** in front of your Node.js server for:

- Improved performance via caching
- Better static asset delivery
- TLS termination and header management
- Simplified load balancing or security

### Example: `nginx.conf`

Below is an example Nginx configuration that:

- Proxies `/cgi-bin` requests to the Node.js/cgi-core server running on `localhost:3001`
- Enables **caching** for `GET` responses
- Serves static assets directly from the filesystem with browser caching

> ⚠️ **Disclaimer**: This nginx.conf is intended for **local testing only**, not production use. The `$host` variable reflects client input and may be untrusted. When proxying to a local backend, always use a static `Host` value to avoid security issues like header spoofing or cache poisoning.

```nginx
worker_processes 1;

events {
  worker_connections 1024;
}

http {
  proxy_cache_path /tmp/nginx_cache levels=1:2 keys_zone=STATIC:10m max_size=100m inactive=60m use_temp_path=off;

  server {
    listen      3002;
    server_name 127.0.0.1;

    # Proxy CGI requests and enable caching
    location /cgi-bin {
      proxy_pass http://127.0.0.1:3001;
      proxy_http_version 1.1;
      proxy_set_header Connection "";
      proxy_set_header Host $host;
      proxy_set_header X-Real-IP $remote_addr;
      proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
      proxy_set_header X-Forwarded-Proto $scheme;

      proxy_cache STATIC;
      proxy_cache_methods GET;
      proxy_cache_key "$scheme$request_method$host$request_uri";
      proxy_cache_valid 200 302 10m;
      proxy_cache_valid 404 1m;
      add_header X-Proxy-Cache $upstream_cache_status;
    }

    # Serve static files and enable browser caching
    location / {
      root /path/to/your/htdocs;
      index index.htm index.html;

      location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg|woff2?)$ {
        expires 30d;
        add_header Cache-Control "public";
        access_log off;
      }
    }
  }
}
```

## Notable Releases

v2.0.0 - RFC 3875 CGI contract updates with breaking changes, including:

- `SCRIPT_NAME` now includes `urlPath`
- Script `cwd` is now the directory that contains the script
- Default interpreter path for Python on POSIX systems is now `/usr/bin/python3`

(2026-12-25)

v1.5.0 - `requestTimeout`: Setting `0` now disables the timeout (2026-08-30)

v1.4.0 - `logRequests`: Added ISO timestamps (2026-07-02)

v1.3.0 - `cgi-server`: Added JSON config file support (2026-06-10)

v1.2.0 - Introduced `trustProxy` config option (2025-08-23)

v1.1.0 - Added extra environment variables support (2025-07-27)

v1.0.0 - First stable version (2025-06-28)

## License

`cgi-core` is released under the [MIT License](https://github.com/lfortin/node-cgi-core/blob/master/LICENSE).

**100% Free:** `cgi-core` can be used freely in both proprietary and open-source projects.

**Attribution is required:** You must retain the author's name and the license information in any distributed code. These items do not need to be user-facing and can remain within the codebase.