import { motion } from 'motion/react';

const banks = [
  { name: 'Bank Partner 1', logo: 'https://myloanwala.com/wp-content/uploads/2025/02/b2-1.png' },
  { name: 'Bank Partner 2', logo: 'https://myloanwala.com/wp-content/uploads/2025/02/b4-1.png' },
  { name: 'Bank Partner 3', logo: 'https://myloanwala.com/wp-content/uploads/2025/02/b5-1.png' },
  { name: 'Bank Partner 4', logo: 'https://myloanwala.com/wp-content/uploads/2025/02/b6-1.png' },
  { name: 'Bank Partner 5', logo: 'https://myloanwala.com/wp-content/uploads/2025/02/b7-1.png' },
  { name: 'Bank Partner 6', logo: 'https://myloanwala.com/wp-content/uploads/2025/02/b8-1.png' },
  { name: 'Bank Partner 7', logo: 'https://myloanwala.com/wp-content/uploads/2025/02/b9-1.png' },
  { name: 'Bank Partner 8', logo: 'https://myloanwala.com/wp-content/uploads/2025/02/b10.png' },
];

export function ApplySection() {
  return (
    <section id="apply" className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#283241] mb-4">Our Bank Partners</h2>
          <div className="w-24 h-1 bg-[#FAA61A] mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 items-center justify-items-center">
          {banks.map((bank, index) => (
            <motion.div
              key={bank.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full flex items-center justify-center h-32 hover:shadow-md transition-shadow group"
            >
              <img 
                src={bank.logo} 
                alt={`${bank.name} logo`} 
                referrerPolicy="no-referrer"
                className="max-h-16 max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300 opacity-70 group-hover:opacity-100"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(bank.name)}&background=fff&color=283241&font-size=0.33&bold=true`;
                  (e.target as HTMLImageElement).className = "max-h-16 max-w-full object-contain transition-all duration-300";
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
