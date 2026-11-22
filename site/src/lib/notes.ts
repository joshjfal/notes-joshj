import { getCollection, type CollectionEntry } from 'astro:content';

export type Note = CollectionEntry<'docs'>;

export interface Section {
	id: string;
	title: string;
	description?: string;
	image?: string;
	order: number;
	count: number;
}

export async function getNotes() {
	const all = await getCollection('docs', ({ data }) => !(import.meta.env.PROD && data.draft));
	const articles = all
		.filter((e) => e.id.includes('/') && e.data.date)
		.sort((a, b) => b.data.date!.getTime() - a.data.date!.getTime());
	const sections: Section[] = all
		.filter((e) => !e.id.includes('/') && e.id !== 'index')
		.map((e) => ({
			id: e.id,
			title: e.data.title,
			description: e.data.description,
			image: e.data.image,
			order: e.data.sidebar?.order ?? 999,
			count: articles.filter((a) => a.id.startsWith(`${e.id}/`)).length,
		}))
		.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
	return { articles, sections };
}

export const sectionOf = (note: Note, sections: Section[]) =>
	sections.find((s) => note.id.startsWith(`${s.id}/`));

export const formatDate = (d: Date) =>
	d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
