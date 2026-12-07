import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const app = new URL("../../apps/care/web/", import.meta.url);
const require = createRequire(new URL("package.json", app));
const args = process.argv.slice(2);
const explicitBundler = args.some((arg) =>
  ["--webpack", "--turbopack", "--turbo"].includes(arg),
);
const existingOptions = process.env.NODE_OPTIONS ?? "";
// Preserve caller instrumentation and explicitly selected heap limits. Next's
// dev child otherwise defaults to half the machine's RAM, before native costs.
const nodeOptions = /--max[-_]old[-_]space[-_]size(?:=|\s)/.test(existingOptions)
  ? existingOptions
  : `${existingOptions} --max-old-space-size=3072`.trim();
const child = spawn(
  process.execPath,
  [
    require.resolve("next/dist/bin/next"),
    "dev",
    "--hostname",
    "127.0.0.1",
    ...(explicitBundler ? [] : ["--webpack"]),
    ...args,
  ],
  {
    cwd: fileURLToPath(app),
    stdio: "inherit",
    env: { ...process.env, NODE_OPTIONS: nodeOptions },
  },
);
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, () => child.kill(signal));
child.on("error", (error) => {
  console.error(`Unable to start care web: ${error.message}`);
  process.exitCode = 1;
});
child.on("exit", (code, signal) => {
  process.exitCode = code ?? (signal === "SIGINT" ? 130 : 1);
});
