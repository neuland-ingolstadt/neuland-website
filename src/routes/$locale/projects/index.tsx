import { createFileRoute } from '@tanstack/react-router'
import ProjectsPage from '@/components/Projects/projects-page'
import { createTranslator, resolveLocale } from '@/i18n/react'
import { pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/$locale/projects/')({
	head: ({ params }) => {
		const t = createTranslator(
			resolveLocale(params.locale),
			'Projects.metadata'
		)
		return {
			meta: pageMeta({ title: t('title'), description: t('description') })
		}
	},
	component: () => <ProjectsPage />
})
