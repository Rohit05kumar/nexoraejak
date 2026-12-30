import { ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'business-websites',
    index: '01',
    title: 'Business Websites',
    shortDescription:
      'Authoritative corporate and local business websites designed to communicate trust and convert visitors into qualified enquiries.',
    detailedDescription:
      'A structured, high-clarity web presence built around your company positioning, service offerings, and customer journey. Designed for fast loading on mobile and desktop with direct lead-capture pathways.',
    suitableFor: ['Consultancies', 'Real Estate Firms', 'Construction Companies', 'Service Businesses'],
    features: [
      'Custom responsive layout across desktop, tablet, and mobile',
      'Clear service pages and structured navigation architecture',
      'Validated enquiry and quote request forms',
      'Search engine metadata, OpenGraph cards, and semantic HTML',
    ],
    demoPath: '/templates/meridian-capital/preview',
    demoLabel: 'Preview Corporate Demo',
  },
  {
    id: 'restaurant-websites',
    index: '02',
    title: 'Restaurant Websites',
    shortDescription:
      'Atmospheric hospitality websites showcasing menus, interior photography, opening hours, and effortless table reservation flows.',
    detailedDescription:
      'Built for dining rooms, specialty cafes, bakeries, and modern food concepts. We pair rich visual storytelling with fast, readable mobile menus so guests can browse dishes and book or order without friction.',
    suitableFor: ['Fine Dining', 'Specialty Cafes', 'Bakeries & Patisseries', 'Fast-Casual Dining'],
    features: [
      'Structured digital menus readable on small mobile screens',
      'Reservation inquiry flow and direct WhatsApp ordering links',
      'Location, hours, and gallery presentation tailored to hospitality',
      'Optimized image loading for photography-heavy pages',
    ],
    demoPath: '/templates/velour-dining/preview',
    demoLabel: 'Preview Restaurant Demo',
  },
  {
    id: 'ecommerce-websites',
    index: '03',
    title: 'E-commerce Websites',
    shortDescription:
      'Refined online storefronts designed for effortless product discovery, clear pricing, and smooth mobile shopping.',
    detailedDescription:
      'From boutique fashion labels to curated beauty and electronics stores, we build distraction-free storefronts where product imagery, variant choices, and checkout clarity stay front and center.',
    suitableFor: ['Fashion Labels', 'Skincare & Beauty Brands', 'Consumer Electronics', 'Home & Furniture'],
    features: [
      'Filterable product catalogs with category navigation',
      'Clean product detail layouts and interactive cart state',
      'Mobile-first checkout and WhatsApp-assisted order options',
      'Scalable structure ready for payment gateway integration',
    ],
    demoPath: '/templates/atelier-soren/preview',
    demoLabel: 'Preview E-commerce Demo',
  },
  {
    id: 'portfolio-websites',
    index: '04',
    title: 'Portfolio Websites',
    shortDescription:
      'Gallery-grade showcases for photographers, designers, architects, and creative studios who want their work to lead.',
    detailedDescription:
      'Restrained layouts, generous whitespace, and disciplined typography that frame visual work without competing for attention. Organized with clear project case pages and direct commission contact forms.',
    suitableFor: ['Photographers', 'Interior Architects', 'Visual Artists', 'Creative Studios'],
    features: [
      'Curated gallery grids with category filtering',
      'Dedicated case study and project breakdown pages',
      'Minimal navigation focused on visual presentation',
      'Direct commission and booking enquiry integration',
    ],
    demoPath: '/templates/elias-monograph/preview',
    demoLabel: 'Preview Portfolio Demo',
  },
  {
    id: 'landing-pages',
    index: '05',
    title: 'Landing Pages',
    shortDescription:
      'Focused single-objective pages crafted for product launches, event registrations, and paid acquisition campaigns.',
    detailedDescription:
      'Every section is sequenced to move a visitor from clear proposition to action—without distractions, bloated navigation, or filler copy. Built for fast load times and sharp mobile readability.',
    suitableFor: ['Product Launches', 'Events & Summits', 'New Offers', 'Lead Generation Campaigns'],
    features: [
      'Focused visual hierarchy built around one primary action',
      'Structured feature highlights and FAQ sections',
      'Fast-loading lightweight bundles optimized for mobile ads',
      'Direct form validation with confirmation states',
    ],
    demoPath: '/templates/summit-noir/preview',
    demoLabel: 'Preview Event Demo',
  },
  {
    id: 'personal-brand-websites',
    index: '06',
    title: 'Personal Brand Websites',
    shortDescription:
      'Distinctive digital homes for independent consultants, freelancers, founders, and specialists building direct authority.',
    detailedDescription:
      'Move beyond generic link-in-bio pages with a composed personal website that brings together your expertise, selected work, writing or speaking topics, and client booking options.',
    suitableFor: ['Independent Designers', 'Developers & Engineers', 'Coaches & Advisors', 'Founders'],
    features: [
      'Editorial biography and positioning layout',
      'Selected projects and capability summary',
      'Direct consultation booking and contact form',
      'Cohesive typography reflecting your personal voice',
    ],
    demoPath: '/templates/sara-design-practice/preview',
    demoLabel: 'Preview Personal Demo',
  },
  {
    id: 'website-redesign',
    index: '07',
    title: 'Website Redesign',
    shortDescription:
      'Modernizing outdated, slow, or cluttered websites into refined, mobile-ready platforms aligned with where your business is headed.',
    detailedDescription:
      'We audit your existing site structure, typography, mobile usability, and page speed, then rebuild the experience with a disciplined visual system and clean maintainable code while preserving your core content.',
    suitableFor: ['Growing Small Businesses', 'Outdated Corporate Sites', 'Rebranding Companies', 'Low-Conversion Pages'],
    features: [
      'Visual and usability audit of existing pages',
      'Modern responsive layout rebuilt from the ground up',
      'Improved typography, readability, and contrast ratios',
      'Cleaner navigation and stronger enquiry conversion flow',
    ],
    demoPath: '/templates/monolith-studio/preview',
    demoLabel: 'Preview Redesign Concept',
  },
  {
    id: 'custom-web-applications',
    index: '08',
    title: 'Custom Web Applications',
    shortDescription:
      'Tailored browser-based tools, client portals, booking systems, and admin dashboards engineered around your exact workflow.',
    detailedDescription:
      'When off-the-shelf website builders reach their limits, we architect structured React and TypeScript applications backed by authentication, relational databases, and role-based security rules.',
    suitableFor: ['Admin Portals', 'Booking Platforms', 'Content Management Systems', 'Internal Business Tools'],
    features: [
      'Role-based authentication and Row Level Security database setup',
      'Clean CRUD dashboards for managing content and records',
      'Modular TypeScript codebase built for long-term maintenance',
      'Responsive interfaces usable across desktop and mobile devices',
    ],
    demoPath: '/request-quote?service=Custom+Web+Applications',
    demoLabel: 'Discuss Custom Build',
  },
];
