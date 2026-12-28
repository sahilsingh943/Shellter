export default {
	onwarn(warning, handler) {
		// The original project uses `class:` everywhere.
		if (warning.code !== 'class_directive_deprecated') handler(warning)
	},
}
