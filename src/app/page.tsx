import { HeroSection } from '@/components/home/hero-section'
import { ServiceAreaChecker } from '@/components/home/service-area-checker'
import { BenefitsSection } from '@/components/home/benefits-section'
import { FeaturedServices } from '@/components/home/featured-services'
import { ProcessSection } from '@/components/home/process-section'
import { BeforeAfterGallery } from '@/components/home/before-after-gallery'
import { ReviewsSection } from '@/components/home/reviews-section'
import { ServiceAreasSection } from '@/components/home/service-areas-section'
import { TrustSection } from '@/components/home/trust-section'
import { FinalCTASection } from '@/components/home/final-cta-section'

export const metadata = {
  title: 'Dirt Free Carpet - Houston\'s Trusted Carpet Cleaning Since 1989',
  description: 'Professional carpet cleaning in Houston with truck-powered technology. 30-minute dry time, chemical-free cleaning. Serving Houston, Katy, Sugar Land & more. Same-day service available.',
  keywords: 'carpet cleaning Houston, carpet cleaning Katy, Houston carpet cleaners, professional carpet cleaning, truck-mounted carpet cleaning',
  openGraph: {
    title: 'Dirt Free Carpet - Houston\'s Trusted Carpet Cleaning Since 1989',
    description: 'Professional carpet cleaning with truck-powered technology. 30-minute dry time. Same-day service available.',
    type: 'website',
    url: 'https://dirtfreecarpet.com',
    images: [
      {
        url: 'https://dirtfreecarpet.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Dirt Free Carpet Houston',
      },
    ],
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiceAreaChecker />
      <BenefitsSection />
      <FeaturedServices />
      <ProcessSection />
      <BeforeAfterGallery />
      <ReviewsSection />
      <ServiceAreasSection />
      <TrustSection />
      <FinalCTASection />
    </>
  )
}
