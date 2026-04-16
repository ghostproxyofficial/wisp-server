# Wisp Server

A simple Wisp protocol server using Node.js and @mercuryworkshop/wisp-js, ready for deployment behind a Cloudflare Tunnel or on your own network.

## Features
- Handles Wisp/WebSocket connections (TCP mode)
- Simple HTTP status endpoint
- Designed for easy tunneling with Cloudflare

## Requirements
- Node.js 18+
- npm
- (Optional) Cloudflare Tunnel (cloudflared)

## Installation

1. **Clone the repository or download the code:**
   ```sh
   git clone https://github.com/ghostproxyofficial/wisp-server.git
   cd wisp-server
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

## Usage

### Start the Server

```sh
npm start
```

The server will listen on `127.0.0.1:8080` by default.

### Expose to the Internet (Cloudflare Tunnel)

If you want to make your server accessible online, use [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/). Example command:

```sh
cloudflared tunnel --url http://127.0.0.1:8080
```

This will provide a public URL (e.g., `wss://your-tunnel-url`) for clients to connect.

## Connecting Clients

- **WebSocket/Wisp URL:**
  - Use the root path: `wss://your-tunnel-url`
  - Do not add extra subpaths unless you modify the server code.

## Customization
- To change the port or host, edit the `server.listen` line in `index.js`.
- For advanced Wisp options, see the [@mercuryworkshop/wisp-js documentation](https://www.npmjs.com/package/@mercuryworkshop/wisp-js).
