import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";
import Logo from "@/components/Logo";


const Footer = () => {
  
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Measurement", href: "/#services" },
    { label: "Results", href: "/#case-study" },
    { label: "Team", href: "/#team" },
    { label: "Contact", href: "/contact" },
  ];

  const services = [
    { label: "Ti-6Al-4V powder: Grade 5 and Grade 23", href: "/products" },
    { label: "Grade 23 Pro and Grade 5 Pro", href: "/products#grade-23-pro" },
    { label: "In-machine gas flow measurement", href: "/#services" },
    { label: "Feedstock validation and powder recovery", href: "/products" },
    { label: "Consignment stocking", href: "/products" },
  ];

  const contact = [
    { icon: Mail, label: "jemma@nchg.co.uk", href: "mailto:jemma@nchg.co.uk", isLink: true },
    { icon: Phone, label: "+44 (0) 7823 489 248", href: "tel:+447823489248", isLink: true },
    { icon: MapPin, label: "Sutherland Works, Longton, United Kingdom", isLink: false },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <Logo variant="white" className="h-12 w-auto md:h-14" />
            </div>
            <p className="text-primary-foreground/80 mb-6">
              {"Qualified Ti-6Al-4V powder for LPBF and EBM from a resilient British supply chain, and independent measurement inside metal 3D printers."}
            </p>
            <div className="flex space-x-4">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <a 
                  href="https://www.linkedin.com/company/nchg-limited" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Visit NCHG Limited on LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{"Quick Links"}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{"Our Services"}</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href={service.href}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{"Contact Us"}</h3>
            <div className="space-y-4">
              {contact.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={index} className="flex items-center space-x-3">
                    <IconComponent className="w-5 h-5 text-primary-foreground/80" />
                    {item.isLink ? (
                      <a 
                        href={item.href}
                        className="text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <span className="text-primary-foreground/80 text-sm">
                        {item.label}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <Separator className="bg-primary-foreground/20 mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="text-primary-foreground/80 text-sm">
            {"© 2025 NCHG Limited. All rights reserved."}
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="/privacy-policy" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              {"Privacy Policy"}
            </a>
            <a href="/terms-of-service" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              {"Terms of Service"}
            </a>
            <a href="/cookies-policy" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              {"Cookie Policy"}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;