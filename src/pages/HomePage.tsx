import Hero from '../components/Hero'
import FeaturedProjects from '../components/FeaturedProjects'
import LatestWriting from '../components/LatestWriting'
import JourneyPreview from '../components/JourneyPreview'
import DailyBuilding from '../components/DailyBuilding'
import AboutPreview from '../components/AboutPreview'
import CodingProfiles from '../components/CodingProfiles'
import Contact from '../components/Contact'
import PageMeta from '../components/PageMeta'
import { personSchema, websiteSchema } from '../lib/structuredData'

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="Prince Monga | Full-Stack Developer &amp; Cybersecurity Learner"
        description="Prince Monga is a full-stack developer and cybersecurity learner from Gurugram, India. Building with React, Java, and Python while documenting the journey openly."
        structuredData={[websiteSchema(), personSchema()]}
      />

      <main id="main-content">
        <Hero />
        <FeaturedProjects />
        <LatestWriting />
        <JourneyPreview />
        <DailyBuilding />
        <AboutPreview />
        <CodingProfiles />
        <Contact />
      </main>
    </>
  )
}
