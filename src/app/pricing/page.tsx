import { Pricing } from '@/components/sections/pricing'

export default function PricingPage() {
  return (
    <main>
      <section id="pricing">
        <Pricing />
      </section>
    </main>
  )
}

export const metadata = {
  title: 'Pricing - Test Site',
  description: 'Choose the perfect plan for your needs',
}