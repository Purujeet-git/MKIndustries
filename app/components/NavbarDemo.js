"use client";
import {
  Navbar,
  NavBody,
  NavItems, // We will use this for the individual links
  NavDropdown, // Our new component
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "../components/ui/resizable-navbar";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function NavbarDemo() {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Split your items into Products and Main Links
  const productItems = [
    { name: "Furniture Hardware", link: "/products" },
    { name: "Automobile Spare Parts", link: "/automobile" },
    { name: "Aluminium Cap", link: "/Aluminium" },
    { name: "Fence Fittings", link: "/fence" },
    { name: "More Hardware", link: "/more" },
  ];

  const mainLinks = [
    { name: "About Us", link: "/about" },
    { name: "Services", link: "/Services" },
    { name: "Contact", link: "/Contact" },
  ];

  return (
    <div className="relative w-full p-4">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <div className="flex items-center">
            <NavbarLogo />
            {/* Products Dropdown */}
            <NavDropdown title="Products" items={productItems} />
            {/* Other Main Links */}
            <div className="hidden lg:flex items-center space-x-2 ml-4">
               {mainLinks.map((item, idx) => (
                 <a key={idx} href={item.link} className="px-4 py-2 text-sm font-medium text-neutral-600 hover:text-black transition-colors">
                   {item.name}
                 </a>
               ))}
            </div>
          </div>
          
          <NavbarButton onClick={() => router.push('https://calendly.com/...')} variant="primary">
            Book a call
          </NavbarButton>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
          </MobileNavHeader>

          <MobileNavMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-400 px-2">Products</p>
            {productItems.map((item, idx) => (
              <a key={idx} href={item.link} className="block w-full px-2 py-1 text-neutral-600">{item.name}</a>
            ))}
            
            <div className="h-[1px] w-full bg-neutral-100 my-2" />
            
            {mainLinks.map((item, idx) => (
              <a key={idx} href={item.link} className="block w-full px-2 py-1 text-neutral-800 font-medium">{item.name}</a>
            ))}

            <NavbarButton onClick={() => router.push('https://calendly.com/...')} variant="primary" className="w-full mt-4">
              Book a call
            </NavbarButton>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
}