import { motion } from 'motion/react';
import { Home, User, Briefcase, Building, Car } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Home Loan',
    description: 'A Home Loan is a secured loan provided by banks and financial institutions to help you purchase or construct a residential property. With flexible repayment tenures and competitive interest rates, owning your dream home is now easier than ever.',
    icon: Home,
    features: ['Low Interest Rates', 'Flexible Tenure up to 30 Years', 'Tax Benefits under Section 80C & 24(b)', 'Quick Processing']
  },
  {
    title: 'Personal Loan',
    description: 'A Personal Loan is an unsecured loan that helps you meet your immediate financial needs without pledging any collateral. Whether it is for a medical emergency, wedding, travel, or debt consolidation, get funds quickly with minimal documentation.',
    icon: User,
    features: ['No Collateral Required', 'Instant Disbursal', 'Flexible Repayment Options', 'Minimal Documentation']
  },
  {
    title: 'Business Loan',
    description: 'Fuel your business growth with our customized Business Loans. Whether you need working capital, funds for expansion, or to purchase new machinery, we provide the financial support your business needs to thrive.',
    icon: Briefcase,
    features: ['High Loan Amounts', 'Customized Repayment Plans', 'Quick Approval', 'Support for SMEs & MSMEs']
  },
  {
    title: 'Loan Against Property',
    description: 'Unlock the hidden value of your property with a Loan Against Property (LAP). Use your residential or commercial property as collateral to secure a high-value loan at lower interest rates for your personal or business needs.',
    icon: Building,
    features: ['High Loan-to-Value (LTV) Ratio', 'Lower Interest Rates than Personal Loans', 'Longer Repayment Tenure', 'Continue Using Your Property']
  },
  {
    title: 'Used Car Loan',
    description: 'Bring home your desired car with our Used Car Loans. We offer attractive interest rates and high loan amounts on a wide range of pre-owned cars, making your dream of owning a vehicle a reality.',
    icon: Car,
    features: ['Up to 100% Financing', 'Flexible Repayment Tenure', 'Quick Processing', 'Wide Range of Approved Vehicles']
  }
];

export function Services() {
  return (
    <main className="pt-16">
      {/* Services Hero */}
      <section className="relative bg-[#283241] text-white py-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FAA61A]/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#8BC53F]/20 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ fontFamily: "'Allerta Stencil', sans-serif" }}>
              Our Services
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Comprehensive financial solutions designed to meet your personal and business needs. Explore our range of loan products.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center`}
              >
                <div className="w-full md:w-1/2">
                  <div className="bg-muted/30 p-12 rounded-3xl flex items-center justify-center aspect-video border border-border">
                    <service.icon className="w-32 h-32 text-[#FAA61A]" />
                  </div>
                </div>
                <div className="w-full md:w-1/2 space-y-6">
                  <h2 className="text-3xl font-bold text-[#283241]">{service.title}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#8BC53F] shrink-0" />
                        <span className="font-medium text-[#283241]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4">
                    <Link to="/#apply" className={cn(buttonVariants({ variant: "default" }), "bg-[#FAA61A] text-[#283241] hover:bg-[#FAA61A]/90 font-bold px-8 h-12")}>
                      Apply Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
