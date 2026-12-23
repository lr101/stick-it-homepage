import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);
const exportedHomepage = new URL("../dist/index.html", import.meta.url);

test("the homepage builds to a static, accessible product page", async () => {
  let html;

  try {
    html = await readFile(exportedHomepage, "utf8");
  } catch {
    assert.fail("The static homepage is missing. Run `pnpm build` first.");
  }

  assert.match(html, /<a[^>]+href="#main-content"[^>]*>Skip to content<\/a>/);
  assert.match(html, /Where do\s*<br\s*\/?>\s*stickers/);
  assert.match(html, /Map your finds/);
  assert.match(html, /Follow the feed/);
  assert.match(html, /Play together/);
  assert.match(html, /href="#features"/);
  assert.match(html, /href="#get"/);
  assert.match(html, /href="https:\/\/stick-it\.lr-projects\.de\/"/);
  assert.match(html, /Add\s+to\s+Home\s+Screen/);
  assert.match(
    html,
    /play\.google\.com\/store\/apps\/details\?id=com\.TheGermanApps\.buff_lisa/,
  );
  assert.doesNotMatch(html, /apps\.apple\.com|App Store/i);
});

test("the project has no Next.js or React runtime files or dependencies", async () => {
  const packageJson = JSON.parse(
    await readFile(new URL("../package.json", import.meta.url), "utf8"),
  );
  const dependencies = {
    ...packageJson.dependencies,
    ...packageJson.devDependencies,
  };

  for (const dependency of [
    "next",
    "react",
    "react-dom",
    "tailwindcss",
    "framer-motion",
  ]) {
    assert.equal(
      dependencies[dependency],
      undefined,
      `${dependency} is still installed`,
    );
  }

  for (const path of [
    "next.config.js",
    "next-env.d.ts",
    "src/app",
    "src/components",
  ]) {
    await assert.rejects(
      access(new URL(path, projectRoot)),
      `${path} still exists`,
    );
  }
});
