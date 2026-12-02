import { createFileRoute } from '@tanstack/react-router'
import DonationPage from '@/components/donation-page'
import { createTranslator, resolveLocale } from '@/i18n/react'
import { pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/$locale/donation')({
	head: ({ params }) => {
		const t = createTranslator(resolveLocale(params.locale), 'Donation')
		return {
			meta: pageMeta({ title: t('title'), description: t('description') })
		}
	},
	component: () => <DonationPage />
})
