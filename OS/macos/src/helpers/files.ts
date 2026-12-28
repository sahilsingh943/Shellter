export interface TextFile {
	kind: 'text';
	name: string;
	body: string;
}

export interface Picture {
	kind: 'picture';
	name: string;
	src: string;
}

export interface Folder {
	kind: 'folder';
	name: string;
	children: Entry[];
}

export type Entry = TextFile | Picture | Folder;

export function find(root: Folder, path: readonly string[]): Entry | undefined {
	let entry: Entry | undefined = root;
	for (const name of path) {
		if (entry?.kind !== 'folder') return undefined;
		entry = entry.children.find((child) => child.name.toLowerCase() === name.toLowerCase());
	}
	return entry;
}

/** Turns what was typed after `cd` or `cat` into folder names below Home. */
export function resolve(current: readonly string[], typed: string): string[] {
	const path = /^[~/]/.test(typed) ? [] : [...current];
	for (const part of typed.replace(/^[~/]+/, '').split('/')) {
		if (part === '..') path.pop();
		else if (part && part !== '.') path.push(part);
	}
	return path;
}

/** "New Folder", then "New Folder 2"; the ending of a file stays last. */
export function unique_name(folder: Folder, name: string) {
	const taken = new Set(folder.children.map((child) => child.name.toLowerCase()));
	const [, base, ending] = /^(.*?)(\.\w+)?$/.exec(name)!;
	let result = name;
	for (let count = 2; taken.has(result.toLowerCase()); count++) result = `${base} ${count}${ending ?? ''}`;
	return result;
}

export function text_files(folder: Folder): TextFile[] {
	return folder.children.flatMap((child) => (child.kind === 'folder' ? text_files(child) : child.kind === 'text' ? [child] : []));
}
