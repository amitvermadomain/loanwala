import { motion } from 'motion/react';
import { 
  User, 
  Briefcase, 
  Home, 
  GraduationCap, 
  Car, 
  HeartPulse,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const services = [
  {
    title: 'Personal Loan',
    description: 'Quick and easy personal loans for all your immediate financial requirements with minimal documentation.',
    icon: User,
    color: 'bg-blue-500/10 text-blue-600',
    href: '#personal'
  },
  {
    title: 'Business Loan',
    description: 'Empower your business with our flexible loan options designed to help you scale and succeed.',
    icon: Briefcase,
    color: 'bg-emerald-500/10 text-emerald-600',
    href: '#business'
  },
  {
    title: 'Home Loan',
    description: 'Get closer to your dream home with our attractive interest rates and long repayment tenures.',
    icon: Home,
    color: 'bg-orange-500/10 text-orange-600',
    href: '#home'
  },
  {
    title: 'Education Loan',
    description: 'Invest in your future with our education loans covering tuition fees and other academic expenses.',
    icon: GraduationCap,
    color: 'bg-purple-500/10 text-purple-600',
    href: '#education'
  },
  {
    title: 'Car Loan',
    description: 'Drive home your dream car with our quick approval process and competitive financing options.',
    icon: Car,
    color: 'bg-red-500/10 text-red-600',
    href: '#car'
  },
  {
    title: 'Medical Loan',
    description: 'Focus on health, not finances. Get instant medical loans for emergency healthcare needs.',
    icon: HeartPulse,
    color: 'bg-pink-500/10 text-pink-600',
    href: '#medical'
  }
];

export function LoanServices() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-[800px] mx-auto mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Comprehensive <span className="text-primary">Financial Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We offer a diverse portfolio of specialized loan products designed to meet the unique financial requirements of individuals and enterprises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group hover:shadow-xl transition-all duration-300 border-none bg-background">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed pt-2">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="p-0 h-auto font-semibold text-primary group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
