import test from "node:test";
import assert from "node:assert/strict";

import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

test("keeps the image hidden while its placeholder is showing", async (t) => {
	const vite = await createServer({
		appType: "custom",
		logLevel: "error",
		server: { middlewareMode: true, hmr: false },
	});
	t.after(() => vite.close());

	const { ResultCard } = await vite.ssrLoadModule(
		"/src/components/ResultCard.tsx",
	);
	const html = renderToStaticMarkup(
		React.createElement(ResultCard, {
			title: "Test title",
			resultUrl: "https://example.com/item",
			category: "Movies",
			websiteTitle: "Example",
			searchUrl: "https://example.com/search?q={0}",
			imageUrl: "https://example.com/poster.jpg",
			altText: "Test poster",
			query: "test",
		}),
	);

	const imageTag = html.match(/<img\b[^>]*>/)?.[0];
	assert.ok(imageTag, "the card should render an image element");
	const imageClass = imageTag.match(/\bclass="([^"]*)"/)?.[1];
	assert.ok(imageClass, "the image should have a class attribute");
	assert.ok(
		imageClass.split(/\s+/).includes("hidden"),
		`the loading image must be hidden, got class "${imageClass}"`,
	);

	const placeholderClass = html
		.match(/<div\b[^>]*class="([^"]*animate-pulse[^"]*)"[^>]*>/)?.[1];
	assert.ok(placeholderClass, "the card should render a loading placeholder");
	assert.ok(
		!placeholderClass.split(/\s+/).includes("hidden"),
		"the placeholder should be visible while the image is hidden",
	);
});
