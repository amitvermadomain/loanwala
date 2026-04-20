import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-3 md:gap-4 ${className}`}>
      <svg viewBox="0 0 140 100" className="w-20 md:w-24 h-auto shrink-0">
        {/* Sunburst */}
        <path d="M 15,75 L 0,55 L 20,50 L 10,25 L 35,30 L 40,5 L 60,20 L 70,0 L 80,20 L 100,5 L 105,30 L 130,25 L 120,50 L 140,55 L 125,75 Z" fill="#FAA61A" />
        {/* House Base & Roof */}
        <path d="M 70,20 L 35,50 L 45,50 L 45,80 L 95,80 L 95,50 L 105,50 Z" fill="#283241" />
        {/* Chimney */}
        <rect x="80" y="20" width="10" height="20" fill="#283241" />
        {/* Window */}
        <rect x="60" y="45" width="7" height="7" fill="#FAA61A" />
        <rect x="69" y="45" width="7" height="7" fill="#FAA61A" />
        <rect x="60" y="54" width="7" height="7" fill="#FAA61A" />
        <rect x="69" y="54" width="7" height="7" fill="#FAA61A" />
        {/* Green Curve */}
        <path d="M 10,80 Q 70,55 130,80 L 135,88 Q 70,63 5,88 Z" fill="#8BC53F" />
        {/* Text */}
        <text x="15" y="98" fill="#FAA61A" fontSize="11" fontWeight="bold" fontFamily="sans-serif">loanwala.net</text>
      </svg>
      <div className="flex flex-col justify-center pt-1">
        <span className="text-xl md:text-3xl tracking-wider text-white leading-none" style={{ fontFamily: "'Allerta Stencil', sans-serif" }}>
          K.L. MONEY SOLUTIONS
        </span>
        <span className="text-[9px] md:text-[12px] font-medium text-gray-300 uppercase tracking-widest mt-1.5">
          Empowering Businesses, Building Dreams
        </span>
      </div>
    </Link>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { title: string; href: string; items?: { title: string; href: string; description: string }[] }[] = [
    { title: 'Home', href: '/' },
    { title: 'About Us', href: '/about' },
    { title: 'Services', href: '/services' },
    { title: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#283241] text-white">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <NavigationMenu>
              <NavigationMenuList>
                {navItems.map((item) => (
                  <NavigationMenuItem key={item.title}>
                    {item.items ? (
                      <>
                        <NavigationMenuTrigger className="bg-transparent text-white hover:bg-white/10 hover:text-white data-[state=open]:bg-white/10 data-[state=open]:text-white focus:bg-white/10 focus:text-white">
                          {item.title}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] bg-background text-foreground">
                            {item.items.map((subItem) => (
                              <li key={subItem.title}>
                                <NavigationMenuLink
                                  href={subItem.href}
                                  className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                >
                                  <div className="text-sm font-medium leading-none">{subItem.title}</div>
                                  <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                    {subItem.description}
                                  </p>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <Link
                        to={item.href}
                        className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                      >
                        {item.title}
                      </Link>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
            <div className="flex items-center gap-4">
              <Button variant="outline" className="hidden lg:flex gap-2 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white">
                <Phone className="h-4 w-4" />
                <span>+91 9540091404</span>
              </Button>
              <Button className="bg-[#FAA61A] text-[#283241] hover:bg-[#FAA61A]/90 font-bold">Apply Now</Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-white/10 hover:text-white h-10 w-10 text-white">
                <Menu className="h-6 w-6" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  {navItems.map((item) => (
                    <div key={item.title} className="flex flex-col gap-2">
                      {item.items ? (
                        <>
                          <div className="text-lg font-semibold">{item.title}</div>
                          <div className="pl-4 flex flex-col gap-2">
                            {item.items.map((subItem) => (
                              <a
                                key={subItem.title}
                                href={subItem.href}
                                onClick={() => setIsOpen(false)}
                                className="text-muted-foreground hover:text-primary transition-colors"
                              >
                                {subItem.title}
                              </a>
                            ))}
                          </div>
                        </>
                      ) : (
                        <Link
                          to={item.href}
                          onClick={() => setIsOpen(false)}
                          className="text-lg font-semibold hover:text-primary transition-colors"
                        >
                          {item.title}
                        </Link>
                      )}
                    </div>
                  ))}
                  <div className="mt-4 flex flex-col gap-4">
                    <Button variant="outline" className="w-full justify-start gap-2">
                      <Phone className="h-4 w-4" />
                      <span>Call Us</span>
                    </Button>
                    <Button className="w-full bg-[#FAA61A] text-[#283241] hover:bg-[#FAA61A]/90 font-bold">Apply Now</Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
