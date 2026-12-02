import { createFileRoute } from '@tanstack/react-router'
import AboutUsSection from '@/components/AboutUs/about-us-section'
import BlogPreview from '@/components/blog/blog-peview'
import ClientIntro from '@/components/client-intro'
import ClubGallery from '@/components/club-gallery'
import { getEventsData } from '@/components/Events/events-loader'
import EventsSection from '@/components/Events/events-section'
import TerminalSection from '@/components/Layout/terminal-section'
import NextAppShowcase from '@/components/next-app-showcase'
import ProjectsShowcase from '@/components/Projects/projects-showcase'
import TerminalMembership from '@/components/terminal-membership'
import TerminalPartners from '@/components/terminal-partners'
import { createTranslator, resolveLocale, useTranslations } from '@/i18n/react'
import { pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/$locale/')({
	loader: async () => {
		const result = await getEventsData()
		return { eventsData: result.events, error: result.error }
	},
	head: ({ params }) => {
		const t = createTranslator(resolveLocale(params.locale), 'Metadata')
		return {
			meta: pageMeta({ title: t('title'), description: t('description') })
		}
	},
	component: Index
})

function Index() {
	const t = useTranslations('Home')
	const eventsData = Route.useLoaderData()

	return (
		<div className="mx-auto max-w-6xl">
			<ClientIntro />
			<AboutUsSection />
			<ClubGallery />
			<EventsSection
				eventsData={eventsData.eventsData}
				error={eventsData.error}
			/>
			<NextAppShowcase />
			<TerminalSection
				title={t('projectsSection.title')}
				headingLevel={2}
				display
			>
				<ProjectsShowcase />
			</TerminalSection>
			<TerminalSection title="Neuland Blog" headingLevel={2} display>
				<BlogPreview />
			</TerminalSection>
			<TerminalSection
				title={t('partnerSection.title')}
				headingLevel={2}
				display
			>
				<TerminalPartners />
			</TerminalSection>
			<TerminalMembership />
		</div>
	)
}
