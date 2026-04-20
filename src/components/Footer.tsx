import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Logo } from './Navbar';

export function Footer() {
  return (
    <footer className="bg-[#283241] text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Logo />
            <p className="text-gray-300 leading-relaxed mt-4">
              Empowering individuals and businesses with smart, accessible, and transparent financial solutions. 
              Your trusted partner in financial growth.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#FAA61A] hover:text-[#283241] hover:border-transparent transition-all"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 text-[#FAA61A]">Quick Links</h3>
            <ul className="space-y-4">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'EMI Calculator', path: '/#emi-calculator' },
                { name: 'Apply Now', path: '/#apply' },
                { name: 'Contact', path: '/contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-300 hover:text-[#FAA61A] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 text-[#FAA61A]">Our Services</h3>
            <ul className="space-y-4">
              {['Personal Loan', 'Business Loan', 'Home Loan', 'Education Loan', 'Car Loan', 'Medical Loan'].map((service) => (
                <li key={service}>
                  <a href="#" className="text-gray-300 hover:text-[#FAA61A] transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 text-[#FAA61A]">Contact Us</h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="h-6 w-6 text-[#FAA61A] flex-shrink-0" />
                <span className="text-gray-300">
                  G 60-61 Westend Mall, Janak Puri, Delhi-110058.
                </span>
              </li>
              <li className="flex gap-4">
                <Phone className="h-6 w-6 text-[#FAA61A] flex-shrink-0" />
                <div className="flex flex-col gap-1">
                  <span className="text-gray-300">+91 9540091404</span>
                  <span className="text-gray-300">07115544666</span>
                  <span className="text-gray-300">+91 9711554666</span>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="h-6 w-6 text-[#FAA61A] flex-shrink-0" />
                <div className="flex flex-col gap-1">
                  <span className="text-gray-300">klmsolutions2007@gmail.com</span>
                  <span className="text-gray-300">lalit.malhotra@loanwala.net</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="mb-8 bg-white/10" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© 2026 K.L. MONEY SOLUTIONS. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#FAA61A] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#FAA61A] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#FAA61A] transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
