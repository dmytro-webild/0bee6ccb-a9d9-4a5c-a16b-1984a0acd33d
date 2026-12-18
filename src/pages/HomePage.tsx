import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import MetricsRingPanel from "@/components/sections/metrics/MetricsRingPanel";
import TestimonialDeepCoverflow from "@/components/sections/testimonial/TestimonialDeepCoverflow";
import FaqGlyphRows from "@/components/sections/faq/FaqGlyphRows";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns
        brand="EMS Exteriors"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Built for Durability. Designed for Beauty."
          description="EMS Exteriors provides premium roofing, siding, and window solutions for your home. Quality craftsmanship you can trust."
          primaryButton={{
            text: "Get an Estimate",
            href: "tel:4842979725"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/high-angle-beautiful-wooden-house-with-new-roof_23-2149343703.jpg"
          imageAlt="aerial view of house roof"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="About EMS"
          title="Committed to excellence in every project we undertake. EMS Exteriors brings years of expertise to your home's exterior needs."
          button={{
            text: "View Projects",
            href: "#gallery"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/long-shot-man-with-helmet-sitting-roof_23-2149343711.jpg"
          imageAlt="Long shot man with helmet sitting on roof"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Exterior Renovation Projects"
          hoverLabel="View Project"
          button={{
            text: "Contact Us",
            href: "tel:4842979725"
          }}
          items={[
            {
              title: "Asphalt Roofing",
              imageSrc: "https://img.b2bpic.net/free-photo/exterior-home_74190-4300.jpg",
              imageAlt: "Exterior of home",
              href: "tel:4842979725"
            },
            {
              title: "Modern Siding",
              imageSrc: "https://img.b2bpic.net/free-photo/windows-building_1122-873.jpg",
              imageAlt: "Windows of a building",
              href: "tel:4842979725"
            },
            {
              title: "Window Sets",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-apartment-building-facade-with-balconies-varied-hues_84443-73937.jpg",
              imageAlt: "Modern Apartment Building Facade with Balconies and Varied Hues",
              href: "tel:4842979725"
            },
            {
              title: "Roofing Finish",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-beautiful-roof-wooden-house_23-2149343706.jpg",
              imageAlt: "High angle beautiful roof on wooden house",
              href: "tel:4842979725"
            },
            {
              title: "Fiber Siding",
              imageSrc: "https://img.b2bpic.net/free-photo/photo-wood-texture-pattern_58702-15502.jpg",
              imageAlt: "Photo of wood texture pattern",
              href: "tel:4842979725"
            },
            {
              title: "Entryway Doors",
              imageSrc: "https://img.b2bpic.net/free-photo/vintage-old-doors-windows-facade-house_169016-20604.jpg",
              imageAlt: "Vintage old doors and windows on the facade of the house",
              href: "tel:4842979725"
            },
            {
              title: "Thermal Upgrade",
              imageSrc: "https://img.b2bpic.net/free-photo/man-walking-roof_1321-1040.jpg",
              imageAlt: "Man walking on the roof ",
              href: "tel:4842979725"
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsRingPanel" data-webild-section-id="MetricsRingPanel-1" data-section="metrics">
        <MetricsRingPanel
          title="Our Track Record"
          items={[
            {
              value: "1500+",
              label: "Projects Completed"
            },
            {
              value: "98%",
              label: "Satisfaction Rate"
            },
            {
              value: "20",
              label: "Years Experience"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          title="What Our Clients Say"
          description="Trusted by hundreds of homeowners in the area."
          items={[
            {
              name: "Sarah M.",
              role: "Homeowner",
              quote: "The EMS team transformed our roof in two days. Outstanding efficiency and work quality.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-with-tablet-park-looking-camera_23-2147779715.jpg",
              imageAlt: "Woman with tablet in park looking at camera"
            },
            {
              name: "James A.",
              role: "Property Manager",
              quote: "Reliable, professional, and thorough. I trust EMS Exteriors with every property I manage.",
              imageSrc: "https://img.b2bpic.net/free-photo/sale-agent-preparing-presenting-house_23-2149383585.jpg",
              imageAlt: "Sale agent preparing for presenting house"
            },
            {
              name: "Emily C.",
              role: "Homeowner",
              quote: "Very happy with the new siding. Our house looks brand new and feels much warmer.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-beautiful-woman-walking-around_72229-256.jpg",
              imageAlt: "young beautiful woman walking around"
            },
            {
              name: "Mark W.",
              role: "Homeowner",
              quote: "Excellent window replacement service. Their team was respectful and cleaned up completely.",
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-man-looking-camera-holding-cup-coffee_23-2148306626.jpg",
              imageAlt: "Smiley man looking at camera and holding a cup of coffee"
            },
            {
              name: "Linda P.",
              role: "Homeowner",
              quote: "Fair pricing and top-tier materials. Will definitely recommend their services.",
              imageSrc: "https://img.b2bpic.net/free-photo/expressive-senior-female-posing-indoor_344912-354.jpg",
              imageAlt: "Expressive senior female posing indoor"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqGlyphRows" data-webild-section-id="FaqGlyphRows-1" data-section="faq">
        <FaqGlyphRows
          label="Support"
          title="Common Questions"
          description="Get answers to your exterior construction queries."
          button={{
            text: "Contact us",
            href: "tel:4842979725"
          }}
          items={[
            {
              title: "What is the warranty on roofing services?",
              description: "We provide a comprehensive 10-year workmanship warranty on all roof installations."
            },
            {
              title: "Do you handle insurance claims?",
              description: "Yes, our team is experienced in working with insurance adjusters to simplify the process for our clients."
            },
            {
              title: "How long does a siding project take?",
              description: "Most residential siding projects are completed within 3 to 7 business days, depending on house size."
            },
            {
              title: "What window and door brands do you install?",
              description: "We partner with top-rated manufacturers to offer energy-efficient windows and custom exterior doors tailored to your home."
            },
            {
              title: "How do I know if I need a roof replacement?",
              description: "Signs include missing shingles, leaks, or a roof older than 20 years. We perform thorough inspections to guide your decision."
            },
            {
              title: "Are estimates free for exterior projects?",
              description: "Yes, we provide detailed, zero-obligation consultations and estimates for all roofing, siding, window, and door services."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Get a Free Exterior Quote"
          phone="(484) 297-9725"
          submitText="Send Request"
          successText="Thank you! We will reach out with your free estimate."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-working-roof-with-drill_23-2148748774.jpg",
              imageAlt: "Man working on roof with a drill"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/view-building-with-brick-walls_23-2148252832.jpg",
              imageAlt: "View of building with brick walls "
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/modern-home-exterior-with-landscaping-driveway_23-2151974424.jpg",
              imageAlt: "Modern home exterior with landscaping and driveway"
            }
          ]}
          sendingText="Sending..."
          errorText="Not sent, please try again"
          labels={{
            name: "Full Name",
            company: "Phone / Address",
            email: "Email Address",
            message: "Describe Your Project"
          }}
        />
      </div>
    </>
  );
}
