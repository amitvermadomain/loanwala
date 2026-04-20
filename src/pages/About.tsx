import { motion } from 'motion/react';
import { Shield, Target, Users, Award, CheckCircle2 } from 'lucide-react';
import { WhyChooseUs } from '../components/WhyChooseUs';

export function About() {
  return (
    <main className="pt-16">
      {/* About Hero */}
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
              About K.L. MONEY SOLUTIONS
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              We are a premier financial services provider dedicated to empowering businesses and individuals with accessible, transparent, and tailored loan solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-[#283241]">Who We Are</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  At K.L. MONEY SOLUTIONS, we understand that financial needs vary from person to person and business to business. Founded with the vision of making finance accessible to all, we have grown into a trusted partner for thousands of customers across the region.
                </p>
                <p>
                  Our team of experienced financial experts works tirelessly to understand your unique requirements and provide solutions that perfectly align with your goals. Whether you're looking to buy your dream home, expand your business, or meet personal financial obligations, we are here to support you every step of the way.
                </p>
                <p>
                  We pride ourselves on our customer-centric approach, ensuring that every interaction is marked by transparency, integrity, and a genuine desire to help you succeed.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="border-l-4 border-[#FAA61A] pl-4">
                  <div className="text-3xl font-bold text-[#283241]">15+</div>
                  <div className="text-sm text-muted-foreground font-medium">Years Experience</div>
                </div>
                <div className="border-l-4 border-[#8BC53F] pl-4">
                  <div className="text-3xl font-bold text-[#283241]">50k+</div>
                  <div className="text-sm text-muted-foreground font-medium">Happy Clients</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src="https://picsum.photos/seed/team/1000/750" 
                  alt="Our Team" 
                  className="w-full h-auto object-cover aspect-[4/3]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border border-gray-100 max-w-[250px]">
                <div className="flex items-center gap-3 mb-2">
                  <Shield className="w-8 h-8 text-[#FAA61A]" />
                  <span className="font-bold text-[#283241]">Trusted Partner</span>
                </div>
                <p className="text-sm text-muted-foreground">RBI Registered NBFC Partner ensuring complete regulatory compliance.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Advantages of Our Services */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4 text-[#283241]">Advantages of Our Services</h2>
            <p className="text-muted-foreground">
              Experience the difference with our customer-first approach to lending.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Tailored Solutions",
                desc: "We don't believe in one-size-fits-all. Our loan products are customized to match your specific financial profile and requirements."
              },
              {
                icon: Users,
                title: "Dedicated Support",
                desc: "Get assigned a dedicated relationship manager who will guide you through the entire process from application to disbursal."
              },
              {
                icon: Award,
                title: "Best-in-class Rates",
                desc: "Through our extensive network of banking partners, we negotiate the most competitive interest rates for your profile."
              }
            ].map((adv, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-background p-8 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-xl bg-[#FAA61A]/10 flex items-center justify-center mb-6">
                  <adv.icon className="w-7 h-7 text-[#FAA61A]" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#283241]">{adv.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {adv.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us (Reused Component) */}
      <WhyChooseUs />
    </main>
  );
}
