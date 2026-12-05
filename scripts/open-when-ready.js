const http = require("http");
const { exec } = require("child_process");

const TARGET_URL = "http://localhost:3000";
const PROBE_URLS = ["http://127.0.0.1:3000", "http://localhost:3000"];
let opened = false;

const timer = setInterval(() => {
  if (opened) return;
  for (const probe of PROBE_URLS) {
    const req = http.get(probe, () => {
      if (opened) return;
      opened = true;
      clearInterval(timer);
      exec(`start "" "${TARGET_URL}"`);
    });
    req.on("error", () => {
      // Server still booting; check again in 1s
    });
    req.end();
  }
}, 1000);
