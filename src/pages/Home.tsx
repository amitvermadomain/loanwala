import { Hero } from '../components/Hero';
import { LoanServices } from '../components/LoanServices';
import { EMICalculator } from '../components/EMICalculator';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { ApplySection } from '../components/ApplySection';

export function Home() {
  return (
    <main>
      <Hero />
      <LoanServices />
      <WhyChooseUs />
      <EMICalculator />
      <ApplySection />
    </main>
  );
}
