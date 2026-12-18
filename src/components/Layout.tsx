import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="EMS Exteriors"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Projects",
              href: "#gallery"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Contact",
              href: "tel:4842979725"
            }
          ]}
          primaryButton={{
            text: "Call (484) 297-9725",
            href: "tel:4842979725"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterLimeWordmark
          description="Ready to improve your home? Call EMS Exteriors at (484) 297-9725 or get in touch for professional roofing, siding, window, and door solutions."
          primaryButton={{
            text: "Get a Free Estimate",
            href: "tel:4842979725"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Gallery",
                  href: "#gallery"
                },
                {
                  text: "Metrics",
                  href: "#metrics"
                },
                {
                  text: "Testimonials",
                  href: "#testimonial"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Contact",
                  href: "tel:4842979725"
                }
              ]
            },
            {
              title: "Services & Info",
              links: [
                {
                  text: "Roofing Replacement",
                  href: "#hero"
                },
                {
                  text: "Siding Solutions",
                  href: "#hero"
                },
                {
                  text: "Windows & Doors",
                  href: "#hero"
                },
                {
                  text: "Call (484) 297-9725",
                  href: "tel:4842979725"
                },
                {
                  text: "Get Free Estimate",
                  href: "tel:4842979725"
                }
              ]
            }
          ]}
          wordmark="EMS EXTERIORS"
          city="Chicago"
          timeZone="America/Chicago"
          copyright="© 2026 EMS Exteriors. All rights reserved."
        />
      </footer>
    </div>
  );
}
