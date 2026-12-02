import { createFileRoute } from '@tanstack/react-router'
import FetchErrorMessage from '@/components/Markdown/fetch-error-message'
import MarkdownContent from '@/components/Markdown/markdown-content'
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { Link } from '@/i18n/navigation'
import { createTranslator, resolveLocale, useTranslations } from '@/i18n/react'
import { SITE_NAME } from '@/lib/seo'
import { getOutlineDocument, OUTLINE_IDS } from '@/server/legal'

export const Route = createFileRoute('/$locale/legal/satzung')({
	head: ({ params }) => {
		const t = createTranslator(resolveLocale(params.locale), 'Footer')
		return { meta: [{ title: `${t('bylaws')} - ${SITE_NAME}` }] }
	},
	loader: () => getOutlineDocument({ data: OUTLINE_IDS.satzung }),
	component: Satzung
})

function Satzung() {
	const result = Route.useLoaderData()
	const t = useTranslations('Legal.Bylaws')

	return (
		<div>
			<Breadcrumb className="mb-6">
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink asChild>
							<Link href="/">Home</Link>
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink>{t('breadcrumb')}</BreadcrumbLink>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			{result.success && result.content ? (
				<MarkdownContent
					content={`# ${result.title}\n\n${result.content}`}
					showToc
				/>
			) : (
				<FetchErrorMessage title={t('title')} error={result.error} />
			)}
		</div>
	)
}
