import { find, resolve, type Folder } from './files.ts';

export const help = `cat <file>      show a text file
cd <folder>     go to a folder
clear           empty the window
date            show the time
echo <text>     print text
help            show this list
ls              list this folder
mkdir <name>    make a folder
pwd             show where you are
touch <name>    make a text file
whoami          show the user`;

export interface Result {
	output: string;
	path: string[];
}

/** Commands only touch the demo's own files; nothing typed here is ever run as code. */
export function run(line: string, home: Folder, path: string[]): Result {
	const [, command = '', rest = ''] = /^\s*(\S*)\s*(.*?)\s*$/.exec(line)!;
	const argument = rest.replace(/^(["'])(.*)\1$/, '$2').replace(/\\ /g, ' ');
	const say = (output = '') => ({ output, path });
	const here = find(home, path) as Folder;

	if (command === '') return say();
	if (command === 'help') return say(help);
	if (command === 'pwd') return say(['/Users/guest', ...path].join('/'));
	if (command === 'whoami') return say('guest');
	if (command === 'date') return say(new Date().toString());
	if (command === 'echo') return say(argument);

	if (command === 'ls' || command === 'cd' || command === 'cat') {
		if (command === 'cat' && !argument) return say('usage: cat <file>');
		const target = command === 'cd' && !argument ? [] : resolve(path, argument);
		const entry = find(home, target);
		if (!entry) return say(`${command}: ${argument}: No such file or directory`);
		if (command === 'cat') {
			if (entry.kind === 'folder') return say(`cat: ${argument}: Is a directory`);
			return say(entry.kind === 'text' ? entry.body : `cat: ${argument}: Not a text file`);
		}
		if (command === 'ls') return say(entry.kind === 'folder' ? entry.children.map(({ name }) => name).join('\n') : entry.name);
		if (entry.kind !== 'folder') return say(`cd: not a directory: ${argument}`);
		// Uses the names as they are stored, whatever case was typed.
		return { output: '', path: target.map((_, index) => find(home, target.slice(0, index + 1))!.name) };
	}

	if (command === 'mkdir' || command === 'touch') {
		if (!argument) return say(`usage: ${command} <name>`);
		if (argument.includes('/')) return say(`${command}: use a name without "/"`);
		if (find(here, [argument])) return say(command === 'mkdir' ? `mkdir: ${argument}: File exists` : '');
		here.children.push(command === 'mkdir' ? { kind: 'folder', name: argument, children: [] } : { kind: 'text', name: argument, body: '' });
		return say();
	}

	return say(`zsh: command not found: ${command}`);
}
