import test from "node:test";
import assert from "node:assert/strict";

import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { createServer } from "vite";

test("links to the backend GitHub repository", async (t) => {
	const vite = await createServer({
		appType: "custom",
		logLevel: "error",
		server: { middlewareMode: true, hmr: false },
	});
	t.after(() => vite.close());

	const { default: Home } = await vite.ssrLoadModule("/src/components/Home.tsx");
	const html = renderToStaticMarkup(
		React.createElement(
			MemoryRouter,
			null,
			React.createElement(Home),
		),
	);

	const link = html.match(
		/<a\b[^>]*href="https:\/\/github\.com\/Cyclone1070\/spyglass"[^>]*>Backend GitHub<\/a>/,
	)?.[0];
	assert.ok(link, "the home page should link to the Spyglass backend repo");
	assert.match(link, /\btarget="_blank"/);
	assert.match(link, /\brel="noopener noreferrer"/);
});
