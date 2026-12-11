import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const dir = "src/content/posts/_templates";
for (const name of readdirSync(dir)) {
	if (!name.endsWith(".md")) continue;
	const file = `${dir}/${name}`;
	const src = readFileSync(file, "utf8");
	const out = src.replace(/(?<!"){{\s*title\s*}}(?!")/g, '"{{title}}"');
	if (out !== src) {
		writeFileSync(file, out);
		console.log(`quoted {{title}} in ${name}`);
	}
}
