// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://notes.joshj.co.uk',
	integrations: [
		starlight({
			title: 'Josh J',
			description: 'Technical notes and documentation on Azure and AI.',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/joshjfal' },
			],
			pagination: false,
			customCss: ['./src/styles/theme.css'],
			routeMiddleware: './src/route-data.ts',
			components: {
				Header: './src/components/Header.astro',
				PageTitle: './src/components/PageTitle.astro',
				MarkdownContent: './src/components/MarkdownContent.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				PageFrame: './src/components/PageFrame.astro',
			},
		}),
	],
});
