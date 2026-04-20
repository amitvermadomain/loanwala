import { Shield, Zap, Headphones, Percent, FileText, CheckCircle } from 'lucide-react';

const features = [
  {
    title: 'Transparent Process',
    desc: 'No hidden charges or surprise fees. We believe in complete transparency with our customers.',
    icon: Shield
  },
  {
    title: 'Instant Disbursal',
    desc: 'Once approved, the loan amount is credited to your account within hours.',
    icon: Zap
  },
  {
    title: 'Competitive Rates',
    desc: 'We offer some of the most competitive interest rates in the market.',
    icon: Percent
  },
  {
    title: 'Minimal Paperwork',
    desc: 'Our digital-first approach means you can apply with minimal physical documentation.',
    icon: FileText
  },
  {
    title: 'Expert Guidance',
    desc: 'Our financial experts are always available to help you choose the right loan product.',
    icon: Headphones
  },
  {
    title: 'High Approval Rate',
    desc: 'We work with multiple banking partners to ensure the highest chance of approval.',
    icon: CheckCircle
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-[800px] mx-auto mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            The <span className="text-primary">K.L. MONEY SOLUTIONS</span> Advantage
          </h2>
          <p className="text-lg text-muted-foreground">
            Partner with a trusted financial institution dedicated to your success. We combine industry expertise with innovative digital solutions to deliver an unparalleled borrowing experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
