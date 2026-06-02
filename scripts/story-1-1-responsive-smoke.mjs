import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const executable = chromeCandidates.find((candidate) => existsSync(candidate));
if (!executable) {
  throw new Error("No Chromium-compatible browser found for responsive smoke test.");
}

async function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      server.close(() => resolve(address.port));
    });
  });
}

async function waitForHttp(url, label, attempts = 90) {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // Retry while the app or browser process is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Unable to connect to ${label} at ${url}.`);
}

const browserPort = await getFreePort();
const appPort = await getFreePort();
const shouldStartApp = !process.env.STORY_1_1_URL;
const targetUrl = process.env.STORY_1_1_URL ?? `http://127.0.0.1:${appPort}`;
const nextExecutable = process.platform === "win32" ? "node_modules\\.bin\\next.cmd" : "node_modules/.bin/next";
const appServer = shouldStartApp
  ? process.platform === "win32"
    ? spawn(`"${nextExecutable}" dev --hostname 127.0.0.1 --port ${appPort}`, { shell: true, stdio: "ignore" })
    : spawn(nextExecutable, ["dev", "--hostname", "127.0.0.1", "--port", String(appPort)], { stdio: "ignore" })
  : null;
const browser = spawn(executable, [
  "--headless=new",
  "--disable-gpu",
  "--no-first-run",
  "--no-default-browser-check",
  `--remote-debugging-port=${browserPort}`,
  "about:blank",
], { stdio: "ignore" });

async function waitForJson() {
  await waitForHttp(`http://127.0.0.1:${browserPort}/json/version`, "browser debugging endpoint", 60);
  const response = await fetch(`http://127.0.0.1:${browserPort}/json/new?${encodeURIComponent(targetUrl)}`, {
    method: "PUT",
  });
  if (!response.ok) {
    throw new Error(`Unable to open browser target: HTTP ${response.status}`);
  }
  return response.json();
}

function createClient(wsUrl) {
  const socket = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();

  socket.addEventListener("message", (event) => {
    const data = JSON.parse(event.data);
    if (data.id && pending.has(data.id)) {
      pending.get(data.id)(data);
      pending.delete(data.id);
    }
  });

  return new Promise((resolve, reject) => {
    socket.addEventListener("open", () => {
      resolve({
        send(method, params = {}) {
          id += 1;
          socket.send(JSON.stringify({ id, method, params }));
          return new Promise((done) => pending.set(id, done));
        },
        close() {
          socket.close();
        },
      });
    });
    socket.addEventListener("error", reject);
  });
}

async function assertViewport(client, width, height) {
  await client.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 768,
  });
  await client.send("Page.navigate", { url: targetUrl });
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const expression = `JSON.stringify((() => {
    const requiredIds = ["hero", "overview", "unit-types", "location", "amenities", "master-plan", "sales-policy", "contact"];
    const missingIds = requiredIds.filter((id) => !document.getElementById(id));
    const overflowing = Array.from(document.body.querySelectorAll("*"))
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && (rect.left < -1 || rect.right > window.innerWidth + 1);
      })
      .slice(0, 10)
      .map((element) => element.tagName.toLowerCase() + (element.id ? "#" + element.id : ""));
    const clipped = Array.from(document.querySelectorAll("button, a, input, select, textarea, article h3, article p, article dt, article dd, form label"))
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return false;
        const style = window.getComputedStyle(element);
        const clipsX = style.overflowX !== "visible" && element.scrollWidth > element.clientWidth + 1;
        const clipsY = style.overflowY !== "visible" && element.scrollHeight > element.clientHeight + 1;
        return clipsX || clipsY;
      })
      .slice(0, 10)
      .map((element) => element.tagName.toLowerCase() + (element.id ? "#" + element.id : ""));
    return {
      width: window.innerWidth,
      height: window.innerHeight,
      scrollWidth: document.documentElement.scrollWidth,
      missingIds,
      overflowing,
      clipped
    };
  })())`;

  const result = await client.send("Runtime.evaluate", { expression, returnByValue: true });
  if (result.result.exceptionDetails) {
    throw new Error(`Browser evaluation failed: ${result.result.exceptionDetails.text}`);
  }
  const value = JSON.parse(result.result.result.value);
  if (value.missingIds.length) {
    throw new Error(`Missing required sections at ${width}x${height}: ${value.missingIds.join(", ")}`);
  }
  if (value.scrollWidth > value.width + 1 || value.overflowing.length) {
    throw new Error(`Horizontal overflow at ${width}x${height}: ${JSON.stringify(value)}`);
  }
  if (value.clipped.length) {
    throw new Error(`Potential clipped or overlapping text at ${width}x${height}: ${JSON.stringify(value)}`);
  }
}

try {
  await waitForHttp(targetUrl, "Next.js app");
  const page = await waitForJson();
  const client = await createClient(page.webSocketDebuggerUrl);
  await client.send("Page.enable");
  await client.send("Runtime.enable");
  await assertViewport(client, 1440, 900);
  await assertViewport(client, 390, 844);
  client.close();
} finally {
  browser.kill();
  appServer?.kill();
}
