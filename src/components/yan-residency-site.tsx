import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  Flower2,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  Navigation,
  Pause,
  Phone,
  Play,
  ShieldCheck,
  Star,
  Utensils,
  Users,
  VolumeX,
  Waves,
  Wifi,
  X,
  type LucideIcon,
} from "lucide-react";

import aFrameInterior from "@/assets/image-9.png";
import breakfastTable from "@/assets/image-10.png";
import cottageGarden from "@/assets/image-2.png";
import cottageRoom from "@/assets/image-3.png";
import cottageEntrance from "@/assets/image-4.png";
import gardenGrounds from "@/assets/image-5.png";
import gardenBridge from "@/assets/image-6.png";
import deluxeRoom from "@/assets/image-7.png";
import mainExterior from "@/assets/image.png";
import residencyExterior from "@/assets/image-8.png";
import {
  ACCOMMODATION_OPTIONS,
  createBookingEnquirySchema,
  getLocalDateString,
  type BookingFormValues,
} from "@/lib/booking-enquiry";

const PHONE_NUMBER = "+91 88268 24333";
const PHONE_LINK = "tel:+918826824333";
const WHATSAPP_PHONE = "918826824333";
const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=YAN+Residency+Bhimtal+Nainital";
const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3478.2491844638375!2d79.57485721078407!3d29.333692151793027!2m3!1f0!2f0!3f0!2m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a0a1eb5670b783%3A0x7b36c0e8a4792220!2sYAN%20Residency%20Bhimtal%20%E2%80%93%20Nainital!5e0!3m2!1sen!2sin!4v1796622608866!5m2!1sen!2sin";
const PROPERTY_ADDRESS =
  "Patti Purvi 6 Khatas, Nakuchiyatal, Siloti Pandey, Bhimtal, Uttarakhand 263136, India";

const navigationItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Rooms", id: "rooms" },
  { label: "Cottages", id: "cottages" },
  { label: "Experiences", id: "experiences" },
  { label: "Amenities", id: "amenities" },
  { label: "Dining", id: "dining" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
];

function getHeroPhoto(index: number) {
  switch (index % 3) {
    case 0:
      return {
        src: gardenGrounds,
        alt: "Green lawns and cottage surroundings at YAN Residency Bhimtal",
      };
    case 1:
      return {
        src: mainExterior,
        alt: "Stone and timber exterior of YAN Residency in its garden setting",
      };
    default:
      return {
        src: cottageGarden,
        alt: "A-frame cottage and garden seating at YAN Residency",
      };
  }
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      element.classList.add("is-visible");
      return;
    }

    element.classList.add("is-prepared");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={elementRef} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function SiteNavigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateNavigation = () => {
      setIsScrolled(window.scrollY > 24);
      let currentSection = "home";
      for (const item of navigationItems) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= 148) currentSection = item.id;
      }
      setActiveSection(currentSection);
    };

    updateNavigation();
    window.addEventListener("scroll", updateNavigation, { passive: true });
    return () => window.removeEventListener("scroll", updateNavigation);
  }, []);

  return (
    <header className={`site-nav${isScrolled ? " is-scrolled" : ""}`}>
      <a className="brand-lockup" href="#home" aria-label="YAN Residency, home">
        <span className="brand-name">YAN</span>
        <span className="brand-subtitle">RESIDENCY · BHIMTAL</span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {navigationItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeSection === item.id ? "active" : ""}
            aria-current={activeSection === item.id ? "location" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <a className="nav-booking" href="#enquire">
        <span>Book your stay</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      <nav
        id="mobile-navigation"
        className={`mobile-nav-panel${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        {navigationItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={activeSection === item.id ? "location" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a className="mobile-booking-link" href="#enquire" onClick={() => setMenuOpen(false)}>
          Enquire about your stay <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}

function HeroSection() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const activePhoto = getHeroPhoto(heroSlide);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const intervalId = window.setInterval(() => {
      setHeroSlide((current) => (current + 1) % 3);
    }, 6500);
    return () => window.clearInterval(intervalId);
  }, [playing]);

  const selectSlide = (slide: number) => {
    setPlaying(false);
    setHeroSlide((slide + 3) % 3);
  };

  return (
    <section className="hero-section" id="home" aria-label="Welcome to YAN Residency">
      <img
        key={heroSlide}
        className="hero-image"
        src={activePhoto.src}
        alt={activePhoto.alt}
        width="1198"
        height="677"
        fetchPriority="high"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-content page-width">
        <Reveal className="hero-copy">
          <p className="eyebrow eyebrow-light"><span /> Welcome to YAN Residency</p>
          <h1>Escape to Nature.<br />Stay Close to Serenity.</h1>
          <p className="hero-description">
            Discover a peaceful boutique retreat in the green surroundings of Siloti Pandey.
            Charming cottages, comfortable rooms, and a slower pace near Naukuchiatal.
          </p>
          <div className="hero-actions">
            <a className="button button-ivory" href="#rooms">
              Explore our stay <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="button button-outline-light" href="#enquire">Book your stay</a>
          </div>
          <a className="hero-rating" href="#reviews" aria-label="Rated 4.7 out of 5 from 81 Google reviews">
            <span className="rating-stars" aria-hidden="true">★★★★★</span>
            <span><strong>4.7 / 5</strong><i />81 Google reviews</span>
          </a>
        </Reveal>
      </div>

      <div className="hero-bottom page-width">
        <p className="hero-location"><MapPin size={14} aria-hidden="true" /> Siloti Pandey · Bhimtal · Nainital · Uttarakhand</p>
        <div className="hero-controls" aria-label="Hero slideshow controls">
          <button type="button" className="hero-control" aria-label="Previous hero slide" onClick={() => selectSlide(heroSlide + 2)}>
            <ChevronLeft size={17} aria-hidden="true" />
          </button>
          <div className="hero-dots" aria-label="Choose a hero photograph">
            {[0, 1, 2].map((slide) => (
              <button
                key={slide}
                type="button"
                className={heroSlide === slide ? "is-active" : ""}
                aria-label={`Show hero slide ${slide + 1}`}
                aria-current={heroSlide === slide ? "true" : undefined}
                onClick={() => selectSlide(slide)}
              />
            ))}
          </div>
          <button type="button" className="hero-control" aria-label="Next hero slide" onClick={() => selectSlide(heroSlide + 1)}>
            <ChevronRight size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="hero-control hero-play-control"
            aria-label={playing ? "Pause hero slideshow" : "Play hero slideshow"}
            onClick={() => setPlaying((isPlaying) => !isPlaying)}
          >
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          </button>
        </div>
        <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown size={16} aria-hidden="true" /></a>
      </div>
    </section>
  );
}

function WelcomeStrip() {
  return (
    <div className="welcome-strip" aria-label="Property highlights">
      <div className="page-width welcome-strip-inner">
        <p><Star size={15} aria-hidden="true" /><strong>4.7 / 5</strong><span>81 Google reviews</span></p>
        <i aria-hidden="true" />
        <p><Leaf size={16} aria-hidden="true" /><span>A quiet corner of Kumaon</span></p>
        <i aria-hidden="true" />
        <p><MapPin size={15} aria-hidden="true" /><span>Near Naukuchiatal Lake</span></p>
      </div>
    </div>
  );
}

type AccommodationChoice = BookingFormValues["accommodation"];

function AboutSection() {
  return (
    <section id="about" className="section section-about">
      <div className="page-width about-grid">
        <Reveal className="about-photo-wrap">
          <div className="about-photo-frame">
            <img src={residencyExterior} alt="YAN Residency exterior framed by its green garden" width="765" height="1020" loading="lazy" />
          </div>
          <div className="photo-note"><span>01</span><span>A little closer to nature</span></div>
          <div className="about-stamp" aria-hidden="true"><Leaf size={23} /><span>Find<br />your quiet</span></div>
        </Reveal>

        <Reveal className="about-copy">
          <p className="eyebrow"><span /> About our property</p>
          <h2>A Peaceful Hideaway<br />Surrounded by Nature</h2>
          <p>
            Set in the tranquil surroundings of Siloti Pandey near Naukuchiatal, YAN Residency
            offers a refreshing escape from everyday life. This boutique hotel and cottage
            property brings together comfortable rooms, distinctive hillside accommodation,
            garden surroundings, and a peaceful atmosphere.
          </p>
          <p>
            Whether you are planning a romantic getaway, a family holiday, or a relaxing break
            in the Kumaon hills, YAN Residency provides a welcoming base for exploring Bhimtal
            and its beautiful surroundings.
          </p>
          <div className="about-highlights">
            <span><Check size={14} aria-hidden="true" /> Peaceful forest surroundings</span>
            <span><Check size={14} aria-hidden="true" /> Stone and wooden cottages</span>
            <span><Check size={14} aria-hidden="true" /> A-Frame and Hermitage stays</span>
            <span><Check size={14} aria-hidden="true" /> Garden and outdoor pool</span>
            <span><Check size={14} aria-hidden="true" /> On-site restaurant</span>
            <span><Check size={14} aria-hidden="true" /> Complimentary breakfast</span>
            <span><Check size={14} aria-hidden="true" /> Easy access to nearby lakes</span>
          </div>
          <a className="text-link" href="#experiences">Discover the property <ArrowRight size={16} aria-hidden="true" /></a>
        </Reveal>
      </div>
    </section>
  );
}

function AccommodationSection({ onEnquire }: { onEnquire: (choice: AccommodationChoice) => void }) {
  return (
    <section id="rooms" className="section section-accommodations">
      <div className="page-width">
        <Reveal className="section-heading section-heading-centered">
          <p className="eyebrow"><span /> Find your kind of stay</p>
          <h2>Stay Your Way,<br /><em>Surrounded by Nature</em></h2>
          <p>Comfortable guest rooms and distinctive cottage-style accommodation for a peaceful Kumaon getaway.</p>
        </Reveal>

        <div className="stay-grid">
          <Reveal className="stay-card">
            <a className="stay-card-image" href="#enquire" onClick={() => onEnquire("Deluxe Room")} aria-label="Enquire about Deluxe Rooms">
              <img src={deluxeRoom} alt="Guest room at YAN Residency with a comfortable bed and warm timber details" width="574" height="1020" loading="lazy" />
              <span className="stay-number">01</span>
            </a>
            <div className="stay-card-copy">
              <div className="stay-title-row"><h3>Deluxe Rooms</h3><span className="stay-icon"><BedDouble size={17} /></span></div>
              <p>Thoughtfully arranged sleeping spaces and soundproofing for an easy, restful stay.</p>
              <div className="stay-facts"><span>Approx. 30 sq. m.</span><span>Queen + twin bed arrangement</span></div>
              <a href="#enquire" onClick={() => onEnquire("Deluxe Room")} className="stay-link">Enquire now <ArrowUpRight size={15} /></a>
            </div>
          </Reveal>

          <Reveal className="stay-card">
            <a className="stay-card-image" href="#enquire" onClick={() => onEnquire("Stone Cottage")} aria-label="Enquire about Stone Cottages">
              <img src={mainExterior} alt="Stone-fronted building at YAN Residency in a garden setting" width="1005" height="658" loading="lazy" />
              <span className="stay-number">02</span>
            </a>
            <div className="stay-card-copy">
              <div className="stay-title-row"><h3>Stone Cottages</h3><span className="stay-icon"><Mountain size={17} /></span></div>
              <p>Hillside cottage accommodation with reported hill-view or garden-view options.</p>
              <div className="stay-facts"><span>Hill or garden views reported</span></div>
              <a href="#enquire" onClick={() => onEnquire("Stone Cottage")} className="stay-link">Enquire now <ArrowUpRight size={15} /></a>
            </div>
          </Reveal>

          <Reveal className="stay-card">
            <a className="stay-card-image" href="#enquire" onClick={() => onEnquire("Wooden Cottage")} aria-label="Enquire about Wooden Cottages">
              <img src={cottageGarden} alt="A cottage among the garden surroundings at YAN Residency" width="765" height="1020" loading="lazy" />
              <span className="stay-number">03</span>
            </a>
            <div className="stay-card-copy">
              <div className="stay-title-row"><h3>Wooden Cottages</h3><span className="stay-icon"><Leaf size={17} /></span></div>
              <p>A cozy cottage-style stay surrounded by the natural beauty of the Kumaon hills.</p>
              <div className="stay-facts"><span>A quiet garden setting</span></div>
              <a href="#enquire" onClick={() => onEnquire("Wooden Cottage")} className="stay-link">Enquire now <ArrowUpRight size={15} /></a>
            </div>
          </Reveal>

          <Reveal className="stay-card">
            <a className="stay-card-image" href="#enquire" onClick={() => onEnquire("A-Frame Cottage")} aria-label="Enquire about A-Frame and Hermitage Cottages">
              <img src={aFrameInterior} alt="Loft-style A-frame cottage interior at YAN Residency" width="574" height="1020" loading="lazy" />
              <span className="stay-number">04</span>
            </a>
            <div className="stay-card-copy">
              <div className="stay-title-row"><h3>A-Frame & Hermitage</h3><span className="stay-icon"><HouseIcon /></span></div>
              <p>Distinctive hillside stays with larger layouts for couples, families, or small groups.</p>
              <div className="stay-facts"><span>Up to 4 guests reported</span><span>Queen + twin configuration reported</span></div>
              <a href="#enquire" onClick={() => onEnquire("A-Frame Cottage")} className="stay-link">Enquire now <ArrowUpRight size={15} /></a>
            </div>
          </Reveal>
        </div>
        <p className="availability-note"><ShieldCheck size={15} aria-hidden="true" /> Rates and accommodation availability are subject to confirmation with the property.</p>
      </div>
    </section>
  );
}

function HouseIcon() {
  return <BedDouble size={17} aria-hidden="true" />;
}

function CottageSection() {
  return (
    <section id="cottages" className="section section-cottages">
      <div className="page-width cottage-feature-grid">
        <Reveal className="cottage-story">
          <p className="eyebrow eyebrow-light"><span /> The cottage collection</p>
          <h2>Find Your Own<br /><em>Little Hideaway</em><br />in the Hills</h2>
          <p>
            From stone and wooden cottages to distinctive A-Frame and Hermitage stays, discover
            a peaceful setting for a memorable nature escape.
          </p>
          <ul className="cottage-list">
            <li><Check size={14} /> Stone and wooden cottage stays</li>
            <li><Check size={14} /> A-Frame and Hermitage options</li>
            <li><Check size={14} /> Garden and hill-view surroundings reported</li>
            <li><Check size={14} /> Larger options for families and small groups</li>
          </ul>
          <a className="button button-ivory" href="#enquire">Enquire about cottages <ArrowRight size={16} /></a>
        </Reveal>

        <Reveal className="cottage-collage">
          <img className="cottage-collage-main" src={cottageEntrance} alt="Cottage entrance and garden path at YAN Residency" width="765" height="1020" loading="lazy" />
          <img className="cottage-collage-small cottage-collage-top" src={cottageRoom} alt="A cottage room with warm timber interiors" width="487" height="603" loading="lazy" />
          <img className="cottage-collage-small cottage-collage-bottom" src={cottageGarden} alt="A-frame cottage beside garden seating" width="765" height="1020" loading="lazy" />
          <span className="collage-caption">A stay that feels a little more your own</span>
        </Reveal>
      </div>
    </section>
  );
}

function GardenSection() {
  return (
    <section className="section section-garden">
      <img className="garden-backdrop" src={gardenGrounds} alt="" width="1198" height="677" loading="lazy" />
      <div className="garden-overlay" aria-hidden="true" />
      <Reveal className="garden-copy page-width">
        <p className="eyebrow eyebrow-light"><span /> Room to breathe</p>
        <h2>Slow Down,<br /><em>Breathe Deep,</em><br />Enjoy Nature</h2>
        <p>
          Surrounded by peaceful greenery and garden spaces, YAN Residency offers a relaxing
          atmosphere for time away from the crowds.
        </p>
        <div className="garden-tags"><span>Garden surroundings</span><span>Green landscapes</span><span>Quiet hillside setting</span></div>
      </Reveal>
      <div className="garden-side-photo">
        <img src={gardenBridge} alt="A small garden bridge over a stream at YAN Residency" width="574" height="1020" loading="lazy" />
        <span>Little moments outside</span>
      </div>
    </section>
  );
}

function PoolSection() {
  return (
    <section id="experiences" className="section section-pool">
      <div className="page-width pool-layout">
        <Reveal className="pool-visual-wrap">
          <div className="pool-visual" aria-hidden="true">
            <div className="pool-tile-lines" />
            <div className="pool-water"><span /><span /><span /></div>
            <div className="pool-edge"><i /><i /><i /><i /><i /></div>
            <div className="pool-plant"><Leaf /><Leaf /><Leaf /></div>
          </div>
          <p className="pool-image-caption"><Waves size={16} /> Outdoor pool · reported facility</p>
        </Reveal>
        <Reveal className="pool-copy">
          <p className="eyebrow"><span /> A little time to unwind</p>
          <h2>A Refreshing<br /><em>Escape in the Hills</em></h2>
          <p>
            Enjoy the reported outdoor swimming pool during your stay and make time to relax amid
            the peaceful surroundings of YAN Residency.
          </p>
          <div className="pool-points">
            <span><Waves size={17} /> Outdoor swimming pool</span>
            <span><Flower2 size={17} /> Garden atmosphere</span>
            <span><Leaf size={17} /> Quiet resort surroundings</span>
          </div>
          <p className="fine-print">Please confirm pool access and operating details directly with the property.</p>
          <a className="text-link" href="#enquire">Ask about your stay <ArrowRight size={16} /></a>
        </Reveal>
      </div>
    </section>
  );
}

function DiningSection() {
  return (
    <section id="dining" className="section section-dining">
      <div className="page-width dining-grid">
        <Reveal className="dining-copy">
          <p className="eyebrow"><span /> A taste of the hills</p>
          <h2>Delightful Dining<br /><em>During Your Stay</em></h2>
          <p>
            Enjoy convenient in-house dining at the on-site restaurant and coffee shop. Start your
            morning with reported complimentary breakfast options and enjoy the comfort of room
            service during your stay.
          </p>
          <div className="dining-list">
            <span><Utensils size={17} /> On-site restaurant</span>
            <span><Coffee size={17} /> Coffee shop / café</span>
            <span><Check size={16} /> Complimentary breakfast</span>
            <span><ArrowRight size={16} /> Room service</span>
          </div>
          <p className="fine-print">Dining options and service details may vary; please confirm directly with the property.</p>
          <a className="text-link" href="#enquire">Enquire about dining <ArrowRight size={16} /></a>
        </Reveal>
        <Reveal className="dining-photo-wrap">
          <img src={breakfastTable} alt="Breakfast and tea served at YAN Residency" width="765" height="1020" loading="lazy" />
          <div className="dining-photo-label"><span>Slow mornings</span><Coffee size={19} aria-hidden="true" /></div>
        </Reveal>
      </div>
    </section>
  );
}

const amenityItems: { icon: LucideIcon; title: string; detail?: string }[] = [
  { icon: Coffee, title: "Complimentary breakfast" },
  { icon: Utensils, title: "On-site restaurant" },
  { icon: Coffee, title: "Coffee shop / café" },
  { icon: Waves, title: "Outdoor swimming pool" },
  { icon: Wifi, title: "High-speed Wi-Fi", detail: "Reported at 100+ Mbps; actual speeds may vary." },
  { icon: Car, title: "Free on-site parking" },
  { icon: Navigation, title: "Valet parking" },
  { icon: ArrowRight, title: "Room service" },
  { icon: Flower2, title: "Garden area" },
  { icon: VolumeX, title: "Soundproofed rooms" },
  { icon: Car, title: "Parking assistance" },
];

function AmenitiesSection() {
  return (
    <section id="amenities" className="section section-amenities">
      <div className="page-width">
        <Reveal className="section-heading section-heading-centered">
          <p className="eyebrow"><span /> Thoughtful comforts</p>
          <h2>Everything for a<br /><em>Relaxing Stay</em></h2>
          <p>Simple comforts and considered details to help make your time in Bhimtal feel easy.</p>
        </Reveal>
        <div className="amenity-grid">
          {amenityItems.map(({ icon: Icon, title, detail }) => (
            <Reveal className="amenity-card" key={title}>
              <span className="amenity-icon"><Icon size={20} strokeWidth={1.6} aria-hidden="true" /></span>
              <h3>{title}</h3>
              {detail ? <p>{detail}</p> : <p>Reported property facility</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const attractions = [
  {
    number: "01",
    name: "Bhimtal Lake",
    distance: "Approx. 1.3–1.5 km",
    description: "A beautiful lake surrounded by hills, with the scenic atmosphere of a much-loved Uttarakhand destination.",
  },
  {
    number: "02",
    name: "Naukuchiatal Lake",
    distance: "Approx. 3.2 km",
    description: "Discover peaceful surroundings and the serene natural beauty of Naukuchiatal.",
  },
  {
    number: "03",
    name: "Bhimeshwar Hindu Temple",
    distance: "Approx. 1.7 km",
    description: "Visit a local spiritual landmark and discover an important part of the region's heritage.",
  },
  {
    number: "04",
    name: "Ghorakhal Temple",
    distance: "Approx. 8 km",
    description: "Explore a well-known spiritual destination among the beautiful Kumaon hills.",
  },
  {
    number: "05",
    name: "Kainchi Dham",
    distance: "Approx. 18–19 km",
    description: "Visit the renowned spiritual ashram associated with Neem Karoli Baba.",
  },
  {
    number: "06",
    name: "Nainital Lake",
    distance: "Approx. 21–23 km",
    description: "Explore Nainital's iconic lake, framed by picturesque mountain scenery.",
  },
];

function AttractionsSection() {
  return (
    <section className="section section-attractions">
      <div className="page-width">
        <Reveal className="attractions-heading-row">
          <div>
            <p className="eyebrow"><span /> Around the neighbourhood</p>
            <h2>Discover the Kumaon<br /><em>That Calls You Outside</em></h2>
          </div>
          <p>Peaceful lakes, scenic viewpoints, and spiritual landmarks are within driving reach of your stay.</p>
        </Reveal>
        <div className="attraction-grid">
          {attractions.map((place) => (
            <Reveal className="attraction-card" key={place.number}>
              <div className="attraction-card-top"><span>{place.number}</span><MapPin size={17} aria-hidden="true" /></div>
              <h3>{place.name}</h3>
              <p className="attraction-distance">{place.distance}</p>
              <p className="attraction-description">{place.description}</p>
            </Reveal>
          ))}
        </div>
        <p className="fine-print attraction-note">Distances are approximate reported road distances and may vary by route.</p>
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section id="reviews" className="section section-reviews">
      <div className="page-width reviews-layout">
        <Reveal className="reviews-score">
          <p className="eyebrow eyebrow-light"><span /> A stay remembered</p>
          <div className="review-number">4.7<span> / 5</span></div>
          <div className="review-stars" aria-label="Rated 4.7 out of 5">
            {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={19} fill="currentColor" strokeWidth={1.4} aria-hidden="true" />)}
          </div>
          <p className="review-source">81 Google reviews</p>
          <a className="button button-ivory" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">Find us on Google <ArrowUpRight size={15} /></a>
        </Reveal>
        <Reveal className="reviews-copy">
          <h2>Experiences Worth<br /><em>Remembering</em></h2>
          <p>
            A quieter setting, garden views, and the charm of cottage accommodation make a
            thoughtful base for discovering the lakes and landscapes around Bhimtal.
          </p>
          <div className="review-highlights">
            <span><Leaf size={16} /> Peaceful surroundings</span>
            <span><Flower2 size={16} /> Garden views</span>
            <span><BedDouble size={16} /> Cottage accommodation</span>
            <span><MapPin size={16} /> Close to nearby lakes</span>
          </div>
          <p className="fine-print">Rating and review count shown as supplied for Google reviews. No guest testimonials are reproduced here.</p>
        </Reveal>
      </div>
    </section>
  );
}

function GalleryTile({
  src,
  alt,
  caption,
  index,
  className = "",
  onOpen,
}: {
  src: string;
  alt: string;
  caption: string;
  index: number;
  className?: string;
  onOpen: (index: number) => void;
}) {
  return (
    <button className={`gallery-tile ${className}`} type="button" onClick={() => onOpen(index)} aria-label={`Open photo: ${caption}`}>
      <img src={src} alt={alt} width="765" height="900" loading="lazy" />
      <span className="gallery-tile-caption">{caption}<ArrowUpRight size={16} aria-hidden="true" /></span>
    </button>
  );
}

type GalleryPhoto = { src: string; alt: string; caption: string };

function galleryPhotoAt(index: number): GalleryPhoto {
  switch (((index % 10) + 10) % 10) {
    case 0:
      return { src: mainExterior, alt: "Stone-fronted exterior at YAN Residency", caption: "A warm welcome" };
    case 1:
      return { src: cottageGarden, alt: "Cottage and garden seating at YAN Residency", caption: "Cottages in the garden" };
    case 2:
      return { src: cottageRoom, alt: "Wood-finished cottage room at YAN Residency", caption: "A cottage interior" };
    case 3:
      return { src: cottageEntrance, alt: "Cottage entrance framed by a garden path", caption: "Find your hideaway" };
    case 4:
      return { src: gardenGrounds, alt: "Green grounds and cottages at YAN Residency", caption: "Green all around" };
    case 5:
      return { src: gardenBridge, alt: "Small garden bridge over a stream", caption: "A quiet garden walk" };
    case 6:
      return { src: deluxeRoom, alt: "Guest room with warm wood details", caption: "A restful room" };
    case 7:
      return { src: residencyExterior, alt: "YAN Residency set within its garden", caption: "The property" };
    case 8:
      return { src: aFrameInterior, alt: "Loft sleeping area inside an A-frame cottage", caption: "An A-frame stay" };
    default:
      return { src: breakfastTable, alt: "Breakfast and tea served at YAN Residency", caption: "A slower morning" };
  }
}

function GalleryLightbox({
  index,
  onClose,
  onChange,
}: {
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const photo = galleryPhotoAt(index);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onChange(index + 1);
      if (event.key === "ArrowLeft") onChange(index + 9);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [index, onChange, onClose]);

  return (
    <div className="lightbox-backdrop" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <button className="lightbox-close" type="button" onClick={onClose} aria-label="Close photo gallery"><X size={22} /></button>
      <button className="lightbox-arrow lightbox-previous" type="button" onClick={() => onChange(index + 9)} aria-label="Previous photo"><ChevronLeft size={24} /></button>
      <figure className="lightbox-figure">
        <img src={photo.src} alt={photo.alt} width="1000" height="1200" />
        <figcaption><span>{photo.caption}</span><span>{index + 1} / 10</span></figcaption>
      </figure>
      <button className="lightbox-arrow lightbox-next" type="button" onClick={() => onChange(index + 1)} aria-label="Next photo"><ChevronRight size={24} /></button>
    </div>
  );
}

function GallerySection() {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const closeGallery = () => setGalleryIndex(null);
  const changeGalleryPhoto = (index: number) => setGalleryIndex(((index % 10) + 10) % 10);

  return (
    <section id="gallery" className="section section-gallery">
      <div className="page-width">
        <Reveal className="gallery-heading-row">
          <div>
            <p className="eyebrow"><span /> A glimpse of your stay</p>
            <h2>Explore the Beauty<br /><em>of YAN Residency</em></h2>
          </div>
          <p>Real moments and spaces from the property, captured in the Kumaon hills.</p>
        </Reveal>
        <div className="gallery-grid">
          <GalleryTile src={mainExterior} alt="Stone-fronted exterior at YAN Residency" caption="A warm welcome" index={0} className="gallery-tile-tall" onOpen={setGalleryIndex} />
          <GalleryTile src={cottageGarden} alt="Cottage and garden seating at YAN Residency" caption="Cottages in the garden" index={1} onOpen={setGalleryIndex} />
          <GalleryTile src={gardenGrounds} alt="Green grounds and cottages at YAN Residency" caption="Green all around" index={4} onOpen={setGalleryIndex} />
          <GalleryTile src={cottageRoom} alt="Wood-finished cottage room at YAN Residency" caption="A cottage interior" index={2} onOpen={setGalleryIndex} />
          <GalleryTile src={gardenBridge} alt="Small garden bridge over a stream" caption="A quiet garden walk" index={5} onOpen={setGalleryIndex} />
          <GalleryTile src={deluxeRoom} alt="Guest room with warm wood details" caption="A restful room" index={6} className="gallery-tile-tall" onOpen={setGalleryIndex} />
          <GalleryTile src={cottageEntrance} alt="Cottage entrance framed by a garden path" caption="Find your hideaway" index={3} onOpen={setGalleryIndex} />
          <GalleryTile src={residencyExterior} alt="YAN Residency set within its garden" caption="The property" index={7} onOpen={setGalleryIndex} />
          <GalleryTile src={aFrameInterior} alt="Loft sleeping area inside an A-frame cottage" caption="An A-frame stay" index={8} onOpen={setGalleryIndex} />
          <GalleryTile src={breakfastTable} alt="Breakfast and tea served at YAN Residency" caption="A slower morning" index={9} onOpen={setGalleryIndex} />
        </div>
      </div>
      {galleryIndex !== null ? (
        <GalleryLightbox index={galleryIndex} onClose={closeGallery} onChange={changeGalleryPhoto} />
      ) : null}
    </section>
  );
}

function BookingEnquiryForm({
  preferredAccommodation,
  onPreferenceChange,
}: {
  preferredAccommodation: AccommodationChoice;
  onPreferenceChange: (choice: AccommodationChoice) => void;
}) {
  const [today, setToday] = useState("");
  const [values, setValues] = useState<BookingFormValues>({
    name: "",
    phone: "",
    email: "",
    checkIn: "",
    checkOut: "",
    adults: 1,
    children: 0,
    accommodation: preferredAccommodation,
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormValues, string>>>({});
  const [formStatus, setFormStatus] = useState<{ kind: "success" | "error"; message: string } | null>(null);
  const [whatsappHref, setWhatsappHref] = useState("");

  useEffect(() => setToday(getLocalDateString()), []);

  useEffect(() => {
    setValues((current) => ({ ...current, accommodation: preferredAccommodation }));
  }, [preferredAccommodation]);

  const updateField = <Key extends keyof BookingFormValues>(key: Key, value: BookingFormValues[Key]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      if (key === "checkIn" || key === "checkOut") {
        delete next.checkIn;
        delete next.checkOut;
      }
      return next;
    });
    setFormStatus(null);
  };

  const submitEnquiry = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = createBookingEnquirySchema(getLocalDateString()).safeParse(values);
    if (!result.success) {
      const nextErrors: Partial<Record<keyof BookingFormValues, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && field in values) {
          const fieldName = field as keyof BookingFormValues;
          if (!nextErrors[fieldName]) nextErrors[fieldName] = issue.message;
        }
      }
      setErrors(nextErrors);
      setFormStatus({ kind: "error", message: "Please review the highlighted fields before continuing." });
      setWhatsappHref("");
      return;
    }

    const data = result.data;
    const message = [
      "Hello, I would like to enquire about staying at YAN Residency Bhimtal.",
      `Guest name: ${data.name}`,
      `Mobile number: ${data.phone}`,
      `Email: ${data.email || "Not provided"}`,
      `Check-in: ${data.checkIn}`,
      `Check-out: ${data.checkOut}`,
      `Adults: ${data.adults}`,
      `Children: ${data.children}`,
      `Preferred accommodation: ${data.accommodation}`,
      `Additional message: ${data.message || "None"}`,
    ].join("\n");
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
    setWhatsappHref(url);
    setErrors({});

    let popup: Window | null = null;
    try {
      popup = window.open("about:blank", "_blank");
      if (popup) {
        popup.opener = null;
        popup.location.href = url;
        setFormStatus({
          kind: "success",
          message: "Your enquiry is ready in WhatsApp. Review it there and press Send; your stay is not confirmed until the property replies.",
        });
      } else {
        setFormStatus({
          kind: "success",
          message: "Your enquiry is ready. Use the WhatsApp link below to share it; your stay is not confirmed until the property replies.",
        });
      }
    } catch {
      setFormStatus({
        kind: "success",
        message: "Your enquiry is ready. Use the WhatsApp link below to share it; your stay is not confirmed until the property replies.",
      });
    }
  };

  const fieldError = (key: keyof BookingFormValues, id: string) =>
    errors[key] ? <span className="field-error" id={id}>{errors[key]}</span> : null;

  return (
    <form className="booking-form" onSubmit={submitEnquiry} noValidate>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="guest-name">Guest full name <span>*</span></label>
          <input id="guest-name" autoComplete="name" maxLength={100} value={values.name} onChange={(event) => updateField("name", event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "guest-name-error" : undefined} />
          {fieldError("name", "guest-name-error")}
        </div>
        <div className="form-field">
          <label htmlFor="guest-phone">Mobile number <span>*</span></label>
          <input id="guest-phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="+91 98765 43210" value={values.phone} onChange={(event) => updateField("phone", event.target.value)} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "guest-phone-error" : undefined} />
          {fieldError("phone", "guest-phone-error")}
        </div>
        <div className="form-field">
          <label htmlFor="guest-email">Email address <span className="optional-label">Optional</span></label>
          <input id="guest-email" type="email" autoComplete="email" maxLength={255} placeholder="you@example.com" value={values.email} onChange={(event) => updateField("email", event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "guest-email-error" : undefined} />
          {fieldError("email", "guest-email-error")}
        </div>
        <div className="form-field">
          <label htmlFor="guest-stay">Preferred accommodation</label>
          <div className="select-wrap">
            <select id="guest-stay" value={values.accommodation} onChange={(event) => {
              const choice = ACCOMMODATION_OPTIONS.find((option) => option === event.target.value);
              if (choice) {
                updateField("accommodation", choice);
                onPreferenceChange(choice);
              }
            }}>
              {ACCOMMODATION_OPTIONS.map((choice) => <option key={choice} value={choice}>{choice}</option>)}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="check-in">Check-in date <span>*</span></label>
          <div className="date-input-wrap"><input id="check-in" type="date" min={today || undefined} value={values.checkIn} onChange={(event) => updateField("checkIn", event.target.value)} aria-invalid={Boolean(errors.checkIn)} aria-describedby={errors.checkIn ? "check-in-error" : undefined} /><CalendarDays size={16} aria-hidden="true" /></div>
          {fieldError("checkIn", "check-in-error")}
        </div>
        <div className="form-field">
          <label htmlFor="check-out">Check-out date <span>*</span></label>
          <div className="date-input-wrap"><input id="check-out" type="date" min={values.checkIn || today || undefined} value={values.checkOut} onChange={(event) => updateField("checkOut", event.target.value)} aria-invalid={Boolean(errors.checkOut)} aria-describedby={errors.checkOut ? "check-out-error" : undefined} /><CalendarDays size={16} aria-hidden="true" /></div>
          {fieldError("checkOut", "check-out-error")}
        </div>
        <div className="form-field">
          <label htmlFor="adult-count">Number of adults <span>*</span></label>
          <div className="number-input-wrap"><input id="adult-count" type="number" min="1" step="1" value={values.adults} onChange={(event) => updateField("adults", event.target.value === "" ? 0 : Number(event.target.value))} aria-invalid={Boolean(errors.adults)} aria-describedby={errors.adults ? "adult-count-error" : undefined} /><Users size={16} aria-hidden="true" /></div>
          {fieldError("adults", "adult-count-error")}
        </div>
        <div className="form-field">
          <label htmlFor="child-count">Number of children</label>
          <div className="number-input-wrap"><input id="child-count" type="number" min="0" step="1" value={values.children} onChange={(event) => updateField("children", event.target.value === "" ? 0 : Number(event.target.value))} aria-invalid={Boolean(errors.children)} aria-describedby={errors.children ? "child-count-error" : undefined} /><Users size={16} aria-hidden="true" /></div>
          {fieldError("children", "child-count-error")}
        </div>
        <div className="form-field form-field-wide">
          <label htmlFor="guest-message">Additional message <span className="optional-label">Optional</span></label>
          <textarea id="guest-message" rows={4} maxLength={1000} placeholder="Share anything that would help us understand your stay." value={values.message} onChange={(event) => updateField("message", event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "guest-message-error" : undefined} />
          <div className="textarea-meta"><span>{fieldError("message", "guest-message-error")}</span><span>{values.message.length}/1,000</span></div>
        </div>
      </div>

      {formStatus ? <p className={`form-status form-status-${formStatus.kind}`} role={formStatus.kind === "error" ? "alert" : "status"}>{formStatus.kind === "success" ? <Check size={17} /> : <X size={17} />}{formStatus.message}</p> : null}
      {whatsappHref && formStatus?.kind === "success" ? <a className="whatsapp-fallback" href={whatsappHref} target="_blank" rel="noreferrer">Open your enquiry in WhatsApp <ArrowUpRight size={15} /></a> : null}

      <div className="form-submit-row">
        <button className="button button-ivory" type="submit">Send enquiry on WhatsApp <ArrowRight size={16} aria-hidden="true" /></button>
        <span><ShieldCheck size={15} aria-hidden="true" /> Enquiry only · no reservation is confirmed here</span>
      </div>
    </form>
  );
}

function BookingSection({
  preferredAccommodation,
  onPreferenceChange,
}: {
  preferredAccommodation: AccommodationChoice;
  onPreferenceChange: (choice: AccommodationChoice) => void;
}) {
  return (
    <section id="enquire" className="section section-booking">
      <div className="page-width booking-layout">
        <Reveal className="booking-intro">
          <p className="eyebrow eyebrow-light"><span /> Start planning</p>
          <h2>Plan Your Perfect<br /><em>Nature Escape</em></h2>
          <p>
            Share a few details about your trip. The property can help you enquire about
            accommodation for a romantic getaway, family holiday, or peaceful weekend in Bhimtal.
          </p>
          <div className="booking-contact-card">
            <span className="booking-contact-icon"><Phone size={18} /></span>
            <div><small>Prefer to speak with us?</small><a href={PHONE_LINK}>{PHONE_NUMBER}</a></div>
          </div>
          <p className="booking-disclaimer">Rates and availability are confirmed directly by the property. Sending an enquiry does not confirm a reservation.</p>
        </Reveal>
        <Reveal className="booking-form-card">
          <div className="booking-form-heading"><span>YOUR STAY, YOUR WAY</span><p>Tell us what you have in mind.</p></div>
          <BookingEnquiryForm preferredAccommodation={preferredAccommodation} onPreferenceChange={onPreferenceChange} />
        </Reveal>
      </div>
    </section>
  );
}

function TimingSection() {
  return (
    <section className="section section-timings">
      <div className="page-width timing-layout">
        <Reveal className="timing-heading">
          <p className="eyebrow"><span /> Before you arrive</p>
          <h2>Plan Your Arrival<br /><em>& Departure</em></h2>
          <p>For a smooth start to your stay, please confirm your arrival arrangements with the property before travelling.</p>
        </Reveal>
        <div className="timing-cards">
          <Reveal className="timing-card">
            <span className="timing-icon"><Clock size={20} /></span>
            <p className="timing-label">Check-in</p>
            <h3>12:00 PM – 2:00 PM</h3>
            <p>Reported check-in window. Please confirm your exact arrival time with the property.</p>
          </Reveal>
          <Reveal className="timing-card">
            <span className="timing-icon"><Clock size={20} /></span>
            <p className="timing-label">Check-out</p>
            <h3>10:00 AM</h3>
            <p>Reported departure time. Contact the property directly with any timing questions.</p>
          </Reveal>
        </div>
        <Reveal className="travel-notes">
          <p><Check size={15} /> Couple-friendly; local IDs are reported as accepted.</p>
          <p><X size={15} /> Pets are not allowed, according to the supplied property policy.</p>
          <p><Navigation size={15} /> Call ahead for directions to the secluded hillside setting.</p>
        </Reveal>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section id="contact" className="section section-location">
      <div className="page-width location-layout">
        <Reveal className="location-copy">
          <p className="eyebrow"><span /> Find your way to us</p>
          <h2>Your Peaceful Base<br /><em>in the Heart of Kumaon</em></h2>
          <p>
            In Patti Purvi, Siloti Pandey, near Naukuchiatal, YAN Residency offers a peaceful
            hillside location with driving access to Bhimtal Lake and nearby destinations.
          </p>
          <div className="contact-details">
            <div className="contact-detail"><MapPin size={18} /><div><span>Address</span><p>{PROPERTY_ADDRESS}</p></div></div>
            <div className="contact-detail"><Phone size={17} /><div><span>Call the property</span><a href={PHONE_LINK}>{PHONE_NUMBER}</a></div></div>
          </div>
          <p className="location-note">The property is in a secluded hillside setting. Please contact the hotel before arrival for precise driving directions.</p>
          <div className="location-actions">
            <a className="button button-primary" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">Get directions <Navigation size={15} /></a>
            <a className="button button-outline" href={PHONE_LINK}>Call now <Phone size={15} /></a>
            <a className="button button-outline" href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("Hello, I would like to enquire about YAN Residency Bhimtal.")}`} target="_blank" rel="noreferrer">WhatsApp <MessageCircle size={15} /></a>
          </div>
        </Reveal>
        <Reveal className="map-frame">
          <iframe
            src={MAP_EMBED_URL}
            title="Map showing YAN Residency Bhimtal – Nainital"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a className="map-caption" href={DIRECTIONS_URL} target="_blank" rel="noreferrer"><MapPin size={15} /> Siloti Pandey, Bhimtal <ArrowUpRight size={15} /></a>
        </Reveal>
      </div>
    </section>
  );
}

const frequentlyAskedQuestions = [
  {
    question: "Where is YAN Residency located?",
    answer: `The property is at ${PROPERTY_ADDRESS}, near Naukuchiatal in Bhimtal.`,
  },
  {
    question: "How far is the property from Bhimtal Lake?",
    answer: "The reported road distance is approximately 1.3–1.5 km. The actual route may vary.",
  },
  {
    question: "How far is Naukuchiatal Lake?",
    answer: "Naukuchiatal Lake is approximately 3.2 km away by the reported road distance.",
  },
  {
    question: "Is Kainchi Dham accessible from the hotel?",
    answer: "Yes. Kainchi Dham is approximately 18–19 km away by reported road distance. Route distance may vary.",
  },
  {
    question: "What accommodation types are available?",
    answer: "The property reports deluxe rooms, stone and wooden cottages, and A-Frame and Hermitage cottage options. Please confirm current availability and rates directly.",
  },
  {
    question: "Are wooden cottages available?",
    answer: "Wooden cottages are among the reported accommodation types. Please contact the property to confirm dates, availability, and rates.",
  },
  {
    question: "What are A-Frame and Hermitage cottages?",
    answer: "They are distinctive cottage-style stays. Larger options for up to four guests, with a queen and twin bed configuration, are reported; confirm the layout for your chosen stay.",
  },
  {
    question: "Does the property have an outdoor swimming pool?",
    answer: "An outdoor swimming pool is a reported facility. Please confirm access and operating details with the property before your visit.",
  },
  {
    question: "Is breakfast available?",
    answer: "Complimentary breakfast is reported. Please confirm serving details directly with the property.",
  },
  {
    question: "Does the property offer free Wi-Fi?",
    answer: "Free high-speed Wi-Fi is reported, with connectivity described as 100+ Mbps. Actual speed and coverage may vary.",
  },
  {
    question: "Is free parking available?",
    answer: "Free on-site parking, valet parking, and parking assistance are reported. Contact the property if you need help planning your arrival.",
  },
  {
    question: "Are pets allowed?",
    answer: "Pets are not allowed according to the supplied property policy.",
  },
  {
    question: "What are the check-in and check-out timings?",
    answer: "Check-in is reported between 12:00 PM and 2:00 PM; check-out is 10:00 AM. Please confirm your exact arrival arrangements in advance.",
  },
  {
    question: "How can I get directions to the property?",
    answer: "Use the Get Directions button or call +91 88268 24333. As the property is in a secluded hillside location, calling ahead for precise driving directions is recommended.",
  },
  {
    question: "How can I enquire about room availability?",
    answer: "Use the enquiry form to prepare a WhatsApp message, or call the property. Rates and availability are confirmed directly by the property; an enquiry is not a reservation.",
  },
];

function FAQSection() {
  return (
    <section className="section section-faq">
      <div className="page-width faq-layout">
        <Reveal className="faq-intro">
          <p className="eyebrow"><span /> Helpful details</p>
          <h2>Good to Know<br /><em>Before You Go</em></h2>
          <p>A few answers to help you plan a slower, easier stay in Bhimtal.</p>
          <a className="text-link" href={PHONE_LINK}>Still have a question? Call us <ArrowRight size={16} /></a>
        </Reveal>
        <div className="faq-list">
          {frequentlyAskedQuestions.map((item, index) => (
            <Reveal className="faq-item-wrap" key={item.question}>
              <details className="faq-item">
                <summary><span className="faq-index">{String(index + 1).padStart(2, "0")}</span><span className="faq-question">{item.question}</span><ChevronDown size={18} aria-hidden="true" /></summary>
                <div className="faq-answer"><p>{item.answer}</p></div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const footerLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Rooms", id: "rooms" },
  { label: "Cottages", id: "cottages" },
  { label: "Swimming pool", id: "experiences" },
  { label: "Dining", id: "dining" },
  { label: "Amenities", id: "amenities" },
  { label: "Attractions", id: "attractions" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <div className="footer-brand-column">
          <a className="footer-brand" href="#home"><span>YAN</span><small>RESIDENCY · BHIMTAL</small></a>
          <p>Discover a peaceful boutique retreat surrounded by the natural beauty of Bhimtal. Charming cottages, comfortable rooms, garden surroundings, and relaxing Kumaon hospitality.</p>
          <div className="footer-actions">
            <a href="#enquire">Book your stay <ArrowUpRight size={15} /></a>
            <a href={PHONE_LINK}>Call now <Phone size={14} /></a>
          </div>
        </div>
        <div className="footer-link-column">
          <p className="footer-heading">Explore</p>
          <div className="footer-link-grid">
            {footerLinks.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}
          </div>
        </div>
        <div className="footer-contact-column">
          <p className="footer-heading">Find us</p>
          <a className="footer-address" href={DIRECTIONS_URL} target="_blank" rel="noreferrer"><MapPin size={16} />{PROPERTY_ADDRESS}</a>
          <a className="footer-phone" href={PHONE_LINK}><Phone size={15} />{PHONE_NUMBER}</a>
          <a className="footer-directions" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} /></a>
        </div>
      </div>
      <div className="page-width footer-bottom"><p>© 2026 YAN Residency. All Rights Reserved.</p><p>Siloti Pandey · Bhimtal · Uttarakhand</p><a href="#home">Back to top <ArrowDown size={14} /></a></div>
    </footer>
  );
}

function FloatingContactButtons() {
  return (
    <div className="floating-contact" aria-label="Quick contact">
      <a className="floating-whatsapp" href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("Hello, I would like to enquire about YAN Residency Bhimtal.")}`} target="_blank" rel="noreferrer" aria-label="Send a WhatsApp enquiry">
        <MessageCircle size={19} aria-hidden="true" /><span>WhatsApp</span>
      </a>
      <a className="floating-call" href={PHONE_LINK} aria-label="Call YAN Residency">
        <Phone size={18} aria-hidden="true" /><span>Call</span>
      </a>
    </div>
  );
}

export function YanResidencySite() {
  const [preferredAccommodation, setPreferredAccommodation] = useState<AccommodationChoice>("Any Available Accommodation");

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteNavigation />
      <HeroSection />
      <WelcomeStrip />
      <main id="main-content">
        <AboutSection />
        <AccommodationSection onEnquire={setPreferredAccommodation} />
        <CottageSection />
        <GardenSection />
        <PoolSection />
        <DiningSection />
        <AmenitiesSection />
        <section id="attractions"><AttractionsSection /></section>
        <ReviewsSection />
        <GallerySection />
        <BookingSection preferredAccommodation={preferredAccommodation} onPreferenceChange={setPreferredAccommodation} />
        <TimingSection />
        <LocationSection />
        <FAQSection />
      </main>
      <Footer />
      <FloatingContactButtons />
    </>
  );
}