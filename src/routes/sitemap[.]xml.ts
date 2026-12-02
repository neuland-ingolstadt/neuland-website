import { createFileRoute } from '@tanstack/react-router'
import { allPosts } from 'content-collections'
import type { ProjectDetails } from '@/components/Projects/project-card'
import projectsData from '@/data/projects.json'
import { positions } from '@/lib/positions'
import { localizedUrls, SITE_URL } from '@/lib/seo'
import { fetchAllEvents } from '@/services/events'

type SitemapEntry = {
	/** Path without locale prefix, e.g. `/blog`. */
	path: string
	lastModified?: string
	changeFrequency: string
	priority: number
}

function escapeXml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;')
}

function toIsoDate(value: string | null | undefined): string | undefined {
	if (!value) return undefined
	const date = new Date(value)
	return Number.isNaN(date.getTime()) ? undefined : date.toISOString()
}

/** One `<url>` per locale, each listing all language alternates. */
function renderEntry(entry: SitemapEntry): string {
	const urls = localizedUrls(entry.path)
	const alternates = [
		...urls.map(
			({ locale, url }) =>
				`    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(url)}"/>`
		),
		`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${SITE_URL}${entry.path || '/'}`)}"/>`
	].join('\n')

	return urls
		.map(
			({ url }) => `  <url>
    <loc>${escapeXml(url)}</loc>
${alternates}${
	entry.lastModified
		? `\n    <lastmod>${escapeXml(entry.lastModified)}</lastmod>`
		: ''
}
    <changefreq>${escapeXml(entry.changeFrequency)}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
		)
		.join('\n')
}

async function buildSitemap(): Promise<string> {
	const staticPages: SitemapEntry[] = [
		{ path: '', changeFrequency: 'weekly', priority: 1.0 },
		{ path: '/blog', changeFrequency: 'weekly', priority: 0.8 },
		{ path: '/blog/tags', changeFrequency: 'weekly', priority: 0.4 },
		{ path: '/projects', changeFrequency: 'weekly', priority: 0.8 },
		{ path: '/open-positions', changeFrequency: 'weekly', priority: 0.7 },
		{ path: '/events', changeFrequency: 'daily', priority: 0.8 },
		{ path: '/donation', changeFrequency: 'monthly', priority: 0.5 },
		{ path: '/legal/impressum', changeFrequency: 'monthly', priority: 0.3 },
		{ path: '/legal/datenschutz', changeFrequency: 'monthly', priority: 0.3 },
		{
			path: '/legal/datenschutzordnung',
			changeFrequency: 'monthly',
			priority: 0.3
		},
		{ path: '/legal/satzung', changeFrequency: 'monthly', priority: 0.3 }
	]

	const blogPosts: SitemapEntry[] = allPosts.map((post) => ({
		path: post.url,
		lastModified: toIsoDate(post.date),
		changeFrequency: 'monthly',
		priority: 0.5
	}))

	const tags = new Set(
		allPosts.flatMap((post) => post.tags.map((tag) => tag.toLowerCase()))
	)
	const tagPages: SitemapEntry[] = [...tags].map((tag) => ({
		path: `/blog/tags/${encodeURIComponent(tag)}`,
		changeFrequency: 'weekly',
		priority: 0.3
	}))

	const projectPages: SitemapEntry[] = (projectsData as ProjectDetails[]).map(
		(project) => ({
			path: `/projects/${project.id}`,
			changeFrequency: 'monthly',
			priority: 0.6
		})
	)

	const positionPages: SitemapEntry[] = positions.map((position) => ({
		path: `/open-positions/${position.id}`,
		lastModified: toIsoDate(position.postedAt),
		changeFrequency: 'monthly',
		priority: 0.5
	}))

	const { events } = await fetchAllEvents()
	const eventPages: SitemapEntry[] = events
		.filter((event) => !event.isInternal)
		.map((event) => ({
			path: `/events/${event.id}`,
			changeFrequency: 'weekly',
			priority: 0.6
		}))

	const entries = [
		...staticPages,
		...blogPosts,
		...tagPages,
		...projectPages,
		...positionPages,
		...eventPages
	]

	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.map(renderEntry).join('\n')}
</urlset>`
}

export const Route = createFileRoute('/sitemap.xml')({
	server: {
		handlers: {
			GET: async () =>
				new Response(await buildSitemap(), {
					headers: {
						'Content-Type': 'application/xml; charset=utf-8',
						'Cache-Control':
							'public, s-maxage=3600, stale-while-revalidate=86400'
					}
				})
		}
	}
})
