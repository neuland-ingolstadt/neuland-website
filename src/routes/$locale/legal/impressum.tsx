import { createFileRoute } from '@tanstack/react-router'
import Impressum from '@/components/legal/impressum-page'
import { createTranslator, resolveLocale } from '@/i18n/react'
import { SITE_NAME } from '@/lib/seo'

export const Route = createFileRoute('/$locale/legal/impressum')({
	head: ({ params }) => {
		const t = createTranslator(resolveLocale(params.locale), 'Footer')
		return { meta: [{ title: `${t('legalNotice')} - ${SITE_NAME}` }] }
	},
	component: () => <Impressum />
})
