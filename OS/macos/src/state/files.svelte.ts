import { open_app } from './apps.svelte.ts';
import { find, unique_name, type Entry, type Folder, type TextFile } from '🍎/helpers/files.ts';

const text = (name: string, body: string): TextFile => ({ kind: 'text', name, body });
const folder = (name: string, children: Entry[] = []): Folder => ({ kind: 'folder', name, children });
const picture = (name: string, file: string): Entry => ({ kind: 'picture', name, src: `./wallpapers/${file}` });

/** One tree for the desktop, Finder, Notes and Terminal. It lives until the frame restarts. */
export const home = $state(
	folder('Home', [
		folder('Desktop', [
			text(
				'Welcome.txt',
				'Welcome to the macOS demo in Shellter.\n\nTry these:\n- Open Finder and look through Pictures\n- Type "help" in Terminal\n- Change the wallpaper from the Control Center, top right\n- Right-click the desktop to make a folder\n\nThis is a copy made for the web, not a running macOS. Nothing is saved.',
			),
			folder('Projects', [text('Ideas.txt', 'Write the first idea here.')]),
		]),
		folder('Documents', [
			text('Shopping list.txt', 'Milk\nBread\nCoffee'),
			text('Trip to the coast.txt', 'Friday: train at 9:40\nSaturday: walk along the beach\nSunday: home before dinner'),
		]),
		folder('Downloads'),
		folder('Pictures', [
			picture('Ventura.webp', 'ventura-2.webp'),
			picture('Monterey.jpg', 'monterey-3.jpg'),
			picture('Big Sur.jpg', 'big-sur-graphic-2.jpg'),
		]),
	]) as Folder,
);

export const view = $state({
	/** Folder names below Home that Finder shows. */
	finder: ['Documents'] as string[],
	note: null as TextFile | null,
	preview: null as { name: string; src: string } | null,
});

export function show_folder(path: string[]) {
	view.preview = null;
	view.finder = path;
	open_app('finder');
}

export function open_entry(entry: Entry, path: string[]) {
	if (entry.kind === 'folder') show_folder([...path, entry.name]);
	else if (entry.kind === 'text') {
		view.note = entry;
		open_app('notes');
	} else {
		view.finder = path;
		view.preview = entry;
		open_app('finder');
	}
}

export function add_folder(path: string[]) {
	const parent = find(home, path);
	if (parent?.kind !== 'folder') return;
	parent.children.push(folder(unique_name(parent, 'New Folder')));
}

export function add_note() {
	const parent = find(home, ['Documents']) as Folder;
	parent.children.push(text(unique_name(parent, 'New Note.txt'), ''));
	view.note = parent.children.at(-1) as TextFile;
	open_app('notes');
}

