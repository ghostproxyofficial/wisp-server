// 1. IGNORE SSL ERRORS (Must be line 1)
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

import { server as wisp } from "@mercuryworkshop/wisp-js/server";
import http from "node:http";

// --- STABILITY SETTINGS ---
// Reverted DNS to System Default (Fixes SSL Context Errors)
// UDP disabled to stop the video stuttering
wisp.options.allow_udp_streams = false; 
// --------------------------

const server = http.createServer();

server.on("request", (req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Wisp server is online (System DNS + TCP Mode)");
});

server.on("upgrade", (req, socket, head) => {
  wisp.routeRequest(req, socket, head);
});

server.listen(8080, "127.0.0.1", () => {
  console.log(">> LISTENING: 127.0.0.1:8080");
  console.log(">> MODE: System DNS | TCP Only");
});