import { locales } from '@/i18n/routing'

export const SITE_URL = 'https://neuland-ingolstadt.de'
export const SITE_NAME = 'Neuland Ingolstadt e.V.'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`
export const LOGO_URL = `${SITE_URL}/web-app-manifest-512x512.png`

/** Path without the leading locale segment, e.g. `/de/blog` -> `/blog`. */
export function stripLocale(pathname: string): string {
	const [, segment, ...rest] = pathname.split('/')
	if (!(locales as readonly string[]).includes(segment)) return pathname
	return rest.length > 0 && rest.join('/') !== '' ? `/${rest.join('/')}` : ''
}

/** Absolute URL for a locale-less path in every supported language. */
export function localizedUrls(path: string) {
	return locales.map((locale) => ({
		locale,
		url: `${SITE_URL}/${locale}${path}`
	}))
}

/** Title, description and the matching Open Graph tags for a page. */
export function pageMeta({
	title,
	description,
	type = 'website',
	image
}: {
	title: string
	description: string
	type?: 'website' | 'article'
	image?: string
}) {
	return [
		{ title },
		{ name: 'description', content: description },
		{ property: 'og:title', content: title },
		{ property: 'og:description', content: description },
		{ property: 'og:type', content: type },
		...(image ? [{ property: 'og:image', content: image }] : [])
	]
}

/** JSON-LD script entry for a route's `head.scripts`. */
export function jsonLdScript(data: object) {
	return {
		type: 'application/ld+json',
		children: JSON.stringify(data).replace(/</g, '\\u003c')
	}
}
