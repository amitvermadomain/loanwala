import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-16 pb-24 lg:pt-32 lg:pb-40">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Trusted by 50,000+ Customers
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
              Empowering Your <span className="text-primary">Financial Future</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-[600px] leading-relaxed">
              Partner with <strong className="text-foreground font-bold" style={{ fontFamily: "'Allerta Stencil', sans-serif" }}>K.L. MONEY SOLUTIONS</strong> for tailored financial strategies. We combine industry expertise with innovative digital solutions to deliver competitive rates and seamless processing for all your borrowing needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 text-lg gap-2 text-[#283241] font-bold">
                Explore Solutions <ArrowRight className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg">
                Consult an Expert
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              {[
                'Expedited Processing',
                'Competitive Interest Rates',
                'Streamlined Documentation'
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  {feature}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border bg-card">
              <img
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1000&h=750"
                alt="Financial planning and accounting"
                className="w-full h-auto object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 backdrop-blur-md p-4 rounded-xl border border-white/30">
                    <div className="text-sm font-medium opacity-80 uppercase tracking-wider">Interest Rate</div>
                    <div className="text-3xl font-bold">8.4% <span className="text-sm font-normal">p.a.</span></div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-md p-4 rounded-xl border border-white/30">
                    <div className="text-sm font-medium opacity-80 uppercase tracking-wider">Processing Time</div>
                    <div className="text-3xl font-bold">24 <span className="text-sm font-normal">Hours</span></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/30 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
