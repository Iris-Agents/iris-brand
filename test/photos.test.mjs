// Las fotos de la marca: cada una viene en AVIF y en JPEG, y photos/README.md dice cuál es y dónde va.
// El contraste de lo que va encima no se mide acá: el vidrio pasa con el peor fondo detrás (glass.test.mjs).
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";
import { readText, repoUrl } from "./lib/tokens.mjs";

const files = readdirSync(new URL("photos/", repoUrl)).filter((name) => name !== "README.md");
const photos = [...new Set(files.map((name) => name.replace(/\.[^.]+$/, "")))];
const readme = readText("photos/README.md");

test("en photos/ sólo hay AVIF y JPEG", () => {
	assert.deepEqual(files.filter((name) => !/\.(avif|jpg)$/.test(name)), []);
});

test("cada foto viene en los dos formatos y tiene su fila en el README", () => {
	assert.ok(photos.length > 0);
	for (const photo of photos) {
		for (const format of ["avif", "jpg"]) {
			assert.ok(files.includes(`${photo}.${format}`), `falta ${photo}.${format}`);
			assert.ok(readme.includes(`\`${photo}.${format}\``), `photos/README.md no nombra ${photo}.${format}`);
		}
	}
});
