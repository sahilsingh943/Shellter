import type { Theme } from '🍎/state/preferences.svelte.ts';

export type Wallpaper = {
	name: string;
	type: 'standalone' | 'automatic' | 'dynamic';

	thumbnail: string;

	image?: string;

	/** Timestamps definition in terms of when a new wallpaper should take effect */
	timestamps?: {
		wallpaper?: Record<number, string>;
		theme?: Record<number, Theme['scheme']>;
	};
};

const picture = (file: string) => `./wallpapers/${file}`;

export const wallpapers_config = {
	ventura: {
		name: 'Ventura',
		type: 'dynamic',
		thumbnail: picture('ventura-2.webp'),
		image: picture('ventura-2.webp'),
		timestamps: {
			wallpaper: {
				7: picture('ventura-5.webp'),
				9: picture('ventura-2.webp'),
				12: picture('ventura-3.webp'),
				17: picture('ventura-4.webp'),
				18: picture('ventura-5.webp'),
				19: picture('ventura-1.webp'),
			},
			theme: { 7: 'light', 19: 'dark' },
		},
	},

	monterey: {
		name: 'Monterey',
		type: 'dynamic',
		thumbnail: picture('monterey-2.jpg'),
		image: picture('monterey-2.jpg'),
		timestamps: {
			wallpaper: {
				7: picture('monterey-2.jpg'),
				9: picture('monterey-3.jpg'),
				11: picture('monterey-4.jpg'),
				13: picture('monterey-5.jpg'),
				15: picture('monterey-6.jpg'),
				16: picture('monterey-7.jpg'),
				17: picture('monterey-8.jpg'),
				18: picture('monterey-1.jpg'),
			},
			theme: { 7: 'light', 18: 'dark' },
		},
	},

	'big-sur-graphic': {
		name: 'Big Sur',
		type: 'dynamic',
		thumbnail: picture('big-sur-graphic-2.jpg'),
		image: picture('big-sur-graphic-2.jpg'),
		timestamps: {
			wallpaper: { 7: picture('big-sur-graphic-2.jpg'), 18: picture('big-sur-graphic-1.jpg') },
			theme: { 7: 'light', 18: 'dark' },
		},
	},
} satisfies Record<string, Wallpaper>;

export type WallpaperID = keyof typeof wallpapers_config;
