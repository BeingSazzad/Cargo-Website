import aboutPortTruckImg from './assets/about-port-truck.jpg';
import aboutWarehouseImg from './assets/about-warehouse.jpg';
import avatarElenaImg from './assets/avatar-elena.jpg';
import blog1Img from './assets/blog-1.jpg';
import blog2Img from './assets/blog-2.png';
import heroCardThumbImg from './assets/hero-card-thumb.jpg';
import logo1Img from './assets/logo-1.png';
import logo2Img from './assets/logo-2.png';
import logo3Img from './assets/logo-3.png';
import logo4Img from './assets/logo-4.png';
import logo5Img from './assets/logo-5.png';
import serviceTruckImg from './assets/service-truck.png';
import testimonialSlide1Img from './assets/testimonial-slide-1.jpg';
import testimonialSlide2Img from './assets/testimonial-slide-2.jpg';
import testimonialSlide3Img from './assets/testimonial-slide-3.jpg';
import trustedClient1Img from './assets/trusted-client-1.png';
import trustedClient2Img from './assets/trusted-client-2.png';
import trustedClient3Img from './assets/trusted-client-3.png';
import whyChooseDockImg from './assets/why-choose-dock.png';
import whyChoosePortImg from './assets/why-choose-port.jpg';
import whyChooseRoutesImg from './assets/why-choose-routes.png';
import whyIcon1Svg from './assets/why-icon-1.svg';
import whyIcon2Svg from './assets/why-icon-2.svg';
import whyIcon3Svg from './assets/why-icon-3.svg';
import type {
  BlogPost,
  FaqItem,
  HubLocation,
  PartnerLogo,
  ServiceItem,
  StepItem,
  TestimonialItem,
} from './types/cargo';

export const PARTNER_LOGOS: PartnerLogo[] = [
  { id: 'logo-5', src: logo5Img, alt: 'Shipping Partner 1', width: 133, height: 65 },
  { id: 'logo-1', src: logo1Img, alt: 'Shipping Partner 2', width: 133, height: 31 },
  { id: 'logo-2', src: logo2Img, alt: 'Shipping Partner 3', width: 133, height: 33 },
  { id: 'logo-3', src: logo3Img, alt: 'Shipping Partner 4', width: 133, height: 30 },
  { id: 'logo-4', src: logo4Img, alt: 'Shipping Partner 5', width: 133, height: 53 },
];

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'freight',
    number: '01',
    mode: 'sea',
    title: 'Ocean & Air Shipping',
    tags: ['Sea Freight', 'Air Cargo', 'Trucking'],
    description:
      'Ship full containers by sea, urgent parcels by air, or pallets by truck.',
    details: [
      '20ft, 40ft & shared container (LCL) departures on weekly routes',
      'Direct airport-to-airport priority cargo flights within 2 to 5 days',
      'Regional flatbed and box-truck haulage from port gate to dock',
    ],
    image: serviceTruckImg,
  },
  {
    id: 'warehousing',
    number: '02',
    mode: 'customs',
    title: 'Warehouse Storage',
    tags: ['Safe Storage', 'Sorting', 'Insured'],
    description:
      'Store goods near major ports, sort boxes, and get pallets ready for delivery.',
    details: [
      'Short-term container stripping and pallet consolidation near port hubs',
      'Barcode inventory logging, repacking, and shrink-wrap staging',
      'Scheduled morning dispatch matching factory or retail dock slots',
    ],
    image: aboutWarehouseImg,
  },
  {
    id: 'global',
    number: '03',
    mode: 'customs',
    title: 'Customs Clearance',
    tags: ['Paperwork', 'Import/Export', 'Fast Release'],
    description:
      'We file your customs forms and clear border taxes before your ship arrives.',
    details: [
      'Pre-arrival HS classification review and commercial invoice verification',
      'Import duty estimates sent upfront before cargo boards vessel or flight',
      'Direct port release handoff to bonded local delivery trucks',
    ],
    image: whyChoosePortImg,
  },
  {
    id: 'tracking',
    number: '04',
    mode: 'road',
    title: 'Live Order Tracking',
    tags: ['Live Map', 'Alerts', 'Updates'],
    description:
      'See where your shipment is right now and get updates at every stop.',
    details: [
      'Milestone alerts for port pickup, vessel loading, customs hold/clear, and arrival',
      'Direct updates from your assigned shipping coordinator via email or phone',
      'Signed proof-of-delivery receipts upon warehouse drop-off',
    ],
    image: aboutPortTruckImg,
  },
  {
    id: 'air-express',
    number: '05',
    mode: 'air',
    title: 'Express Air Charter & Priority',
    tags: ['Air Freight', 'Cold Chain', 'Time-Critical'],
    description:
      'Move urgent factory parts and seasonal stock across continents on scheduled freighters.',
    details: [
      'Next-flight-out booking across major Asian, European, and US hubs',
      'Dedicated tarmac supervision and fast customs pre-clearance',
      'Temperature-monitored handling options for sensitive components',
    ],
    image: testimonialSlide3Img,
  },
  {
    id: 'cross-border-road',
    number: '06',
    mode: 'road',
    title: 'Port-to-Door Trucking',
    tags: ['FTL & LTL', 'GPS Dispatch', 'Tail-Lift'],
    description:
      'Dedicated container drayage and pallet distribution directly from port terminals.',
    details: [
      'Chassis drayage straight out of port stacks to avoid terminal demurrage fees',
      'Flexible full-truckload (FTL) and shared-pallet (LTL) regional runs',
      'Tail-lift and pallet-jack delivery options for urban retail locations',
    ],
    image: whyChooseRoutesImg,
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'fast-delivery',
    icon: whyIcon1Svg,
    titleLines: ['On-Time', 'Deliveries'] as const,
    descriptionLines: [
      'Weekly ships and flights keep',
      'your stock arriving on schedule.',
    ] as const,
  },
  {
    id: 'real-time-tracking',
    icon: whyIcon2Svg,
    titleLines: ['Clear Status', 'Updates'] as const,
    descriptionLines: [
      'Check shipment location and',
      'delivery receipts anytime.',
    ] as const,
  },
  {
    id: 'service-coverage',
    icon: whyIcon3Svg,
    titleLines: ['Worldwide', 'Routes'] as const,
    descriptionLines: [
      'Connect ports across Asia,',
      'Europe, the Americas, and Oceania.',
    ] as const,
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: '01',
    timing: 'Same-day quote',
    title: 'Share Your Route & Load',
    description:
      'Send your pickup city, destination port, and cargo weight to compare clear sea, air, and road prices.',
    highlights: ['Clear cost breakdown upfront', 'Best sea, air, or truck route'],
  },
  {
    number: '02',
    timing: '24–48 hr pickup',
    title: 'Booking & Customs Care',
    description:
      'We reserve vessel or flight space, collect pallets from your site, and file customs forms ahead of arrival.',
    highlights: ['Cargo collected in 24 to 48 hours', 'Export & import papers handled'],
  },
  {
    number: '03',
    timing: 'Live status updates',
    title: 'Delivered To Your Door',
    description:
      'Follow every port stop with updates from your coordinator until our truck unloads straight at your warehouse.',
    highlights: ['Coordinator alerts at every stop', 'Direct warehouse or dock drop-off'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 0,
    tag: 'Door Delivery',
    quote:
      '"Fast deliveries and clear communication. From port pickup to warehouse drop-off, the team kept every step simple for us."',
    name: 'Laura Chapter',
    role: 'Operations Lead',
    rating: '5.0',
    avatar: trustedClient1Img,
    image: testimonialSlide1Img,
  },
  {
    id: 1,
    tag: 'Sea Freight',
    quote:
      '"Moving our ocean containers to Nexport gave us steady arrival dates and fewer customs holdups at the port."',
    name: 'Marcus Brooks',
    role: 'Import Manager',
    rating: '4.8',
    avatar: trustedClient2Img,
    image: testimonialSlide2Img,
  },
  {
    id: 2,
    tag: 'Air Cargo',
    quote:
      '"When an urgent air route changes, they warn us right away and move our pallets onto the next cargo flight."',
    name: 'Elena Vance',
    role: 'Supply Manager',
    rating: '4.9',
    avatar: avatarElenaImg,
    image: testimonialSlide3Img,
  },
  {
    id: 3,
    tag: 'Warehousing',
    quote:
      '"Their port-side storage and truck dispatch helped us clear seasonal stock quickly without crowding our own bays."',
    name: 'David Okafor',
    role: 'Warehouse Lead',
    rating: '4.8',
    avatar: trustedClient3Img,
    image: testimonialSlide1Img,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'track-shipment',
    category: 'Customs & Tracking',
    question: 'How can I track my shipment?',
    answer:
      'Send your shipment ID through our Contact form or ask your assigned coordinator to see live container stops and delivery updates.',
  },
  {
    id: 'pickup-speed',
    category: 'Bookings',
    question: 'How fast can you pick up and ship my cargo?',
    answer:
      'In most port cities, we pick up within 24 to 48 hours of booking. Ocean shipments take 12 to 28 days depending on the route, and air cargo arrives in 2 to 5 days.',
  },
  {
    id: 'pricing-quote',
    category: 'Rates',
    question: 'How much does shipping cost and how do I get a price?',
    answer:
      'Pricing depends on box weight, container size, and route. Request a quote from our contact form with your pickup city, drop-off city, and cargo weight to get a clear price breakdown.',
  },
  {
    id: 'customs-taxes',
    category: 'Customs & Tracking',
    question: 'Do you handle customs forms and import taxes?',
    answer:
      'Yes. Our customs team prepares your export and import papers, checks duty rates ahead of time, and clears your goods at the port so trucks can pick them up right away.',
  },
  {
    id: 'door-warehouse',
    category: 'Bookings',
    question: 'Do you offer door-to-door delivery and warehouse storage?',
    answer:
      'Yes. We can store your pallets in port-side warehouses, sort boxes, and deliver straight to your factory or store.',
  },
  {
    id: 'cargo-protection',
    category: 'Customs & Tracking',
    question: 'What happens if my shipment is delayed or damaged?',
    answer:
      'We seal every container, track each stop live, and alert you right away if a port delays a ship. You can also add full cargo insurance covering 100% of your goods value.',
  },
  {
    id: 'minimum-shipment',
    category: 'Rates',
    question: 'Can I ship small loads without booking a full container?',
    answer:
      'Yes. With shared container shipping (LCL), you only pay for the pallet space and weight your boxes use inside the container.',
  },
  {
    id: 'fragile-packing',
    category: 'Bookings',
    question: 'Do you help pack fragile or heavy equipment?',
    answer:
      'Yes. Our warehouse team crates machinery, secures heavy pallets, and adds shock-safe padding before loading onto trucks, ships, or planes.',
  },
  {
    id: 'required-documents',
    category: 'Customs & Tracking',
    question: 'What documents do I need before my cargo can leave?',
    answer:
      'You only need your commercial invoice, packing list, and receiver address. Our coordinators prepare the shipping bill and port paperwork for you.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'pallet-racks-dispatch',
    category: 'Warehouse',
    date: 'July 14, 2026',
    title: 'How organized pallet racks speed up dispatch.',
    excerpt:
      'Clear aisle zones and barcode scans help crews move boxes from dock to truck in minutes.',
    fullText:
      'Keeping fast-moving goods near loading bays and using simple color-coded rack zones cuts forklift travel time in half, so regional trucks depart on schedule every morning.',
    image: blog1Img,
  },
  {
    id: 'container-sizes-guide',
    category: 'Ocean Freight',
    date: 'July 08, 2026',
    title: 'Picking between 20ft and 40ft sea containers.',
    excerpt:
      'Match your carton count and cargo weight to the right container size before you book.',
    fullText:
      'Heavy dense cargo like machinery often hits weight limits inside a 20ft container, while lighter boxed retail stock fits far more cheaply inside a 40ft high-cube unit.',
    image: blog2Img,
  },
  {
    id: 'express-air-freight',
    category: 'Air Cargo',
    date: 'June 29, 2026',
    title: 'When express air freight pays for itself.',
    excerpt:
      'See how express cargo flights keep factory lines running when sea ships fall behind.',
    fullText:
      'When a delayed component threatens to pause assembly or miss a seasonal retail launch, moving key pallets by freighter aircraft protects revenue far beyond the extra air rate.',
    image: testimonialSlide3Img,
  },
  {
    id: 'pre-arrival-customs-checklist',
    category: 'Ocean Freight',
    date: 'June 18, 2026',
    title: 'Avoiding port demurrage with pre-arrival customs filing.',
    excerpt:
      'Submit accurate packing lists and HS codes 72 hours early so containers release on day one.',
    fullText:
      'Most unexpected port storage fees happen because paperwork awaits arrival before customs entry begins. Filing verified invoices while your ship is still at sea clears trucks for immediate gate-out.',
    image: heroCardThumbImg,
  },
  {
    id: 'cross-dock-retail-stock',
    category: 'Warehouse',
    date: 'June 05, 2026',
    title: 'Cross-dock sorting for fast seasonal restocks.',
    excerpt:
      'Split incoming ocean containers into regional store deliveries without weeks of warehousing.',
    fullText:
      'By sorting cartons at our port transfer bay within 24 hours of stripping a container, regional delivery trucks move goods straight to store backrooms and lower storage fees.',
    image: whyChooseDockImg,
  },
  {
    id: 'air-sea-hybrid-lanes',
    category: 'Air Cargo',
    date: 'May 22, 2026',
    title: 'Balancing lead times with sea-to-air cargo transfers.',
    excerpt:
      'Cut multi-week sea routes through intermediate hubs when launch dates tighten mid-shipment.',
    fullText:
      'For urgent stock heading from Asia to Europe, ocean leg transit to Dubai followed by a direct cargo flight trims nearly two weeks off standard sea delivery at lower cost than full air freight.',
    image: aboutPortTruckImg,
  },
];

export const SHIPPING_HUBS: HubLocation[] = [
  {
    id: 'los-angeles',
    city: 'Los Angeles',
    region: 'Americas',
    hubName: 'US West Coast Port',
    detail: 'Sea containers & road trucks',
    transitWindow: '12–16 days from East Asia',
    xPercent: 14,
    yPercent: 40,
    image: aboutPortTruckImg,
  },
  {
    id: 'north-atlantic',
    city: 'New York',
    region: 'Americas',
    hubName: 'East Coast Hub',
    detail: 'Daily air & ocean routes',
    transitWindow: '2–4 days air · 9–12 days EU sea',
    xPercent: 28,
    yPercent: 34,
    image: testimonialSlide3Img,
  },
  {
    id: 'sao-paulo',
    city: 'São Paulo',
    region: 'Americas',
    hubName: 'South America Hub',
    detail: 'Port clearance & delivery',
    transitWindow: '3–5 days air · 14–18 days sea',
    xPercent: 31,
    yPercent: 75,
    image: heroCardThumbImg,
  },
  {
    id: 'london',
    city: 'London',
    region: 'Europe & Africa',
    hubName: 'London Gateway Port',
    detail: 'UK & Europe sea hub',
    transitWindow: '24–48 hr UK pallet dispatch',
    xPercent: 52.5,
    yPercent: 38,
    image: heroCardThumbImg,
  },
  {
    id: 'durban',
    city: 'Durban',
    region: 'Europe & Africa',
    hubName: 'Southern Africa Port',
    detail: 'Weekly container sailings',
    transitWindow: '15–21 days key corridors',
    xPercent: 50,
    yPercent: 64,
    image: testimonialSlide2Img,
  },
  {
    id: 'frankfurt',
    city: 'Frankfurt',
    region: 'Europe & Africa',
    hubName: 'Central Europe Hub',
    detail: 'Fast air & rail links',
    transitWindow: 'Next-day EU truck & air link',
    xPercent: 56,
    yPercent: 31,
    image: aboutWarehouseImg,
  },
  {
    id: 'dubai',
    city: 'Dubai',
    region: 'Middle East & Asia',
    hubName: 'Middle East & Asia Hub',
    detail: 'Sea-to-air cargo transfers',
    transitWindow: '24 hr sea-air cross-dock',
    xPercent: 64,
    yPercent: 48,
    image: testimonialSlide2Img,
  },
  {
    id: 'singapore',
    city: 'Singapore',
    region: 'Middle East & Asia',
    hubName: 'Asia-Pacific HQ',
    detail: 'Main port & dispatch desk',
    transitWindow: 'Same-day hub turnaround',
    xPercent: 74,
    yPercent: 57,
    image: aboutPortTruckImg,
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    region: 'Middle East & Asia',
    hubName: 'East Asia Terminal',
    detail: 'Express port & air service',
    transitWindow: '2–3 days trans-Pacific air',
    xPercent: 78.5,
    yPercent: 34,
    image: testimonialSlide3Img,
  },
  {
    id: 'sydney',
    city: 'Sydney',
    region: 'Oceania',
    hubName: 'Australia Port Hub',
    detail: 'Direct Pacific sea routes',
    transitWindow: '9–13 days from Singapore',
    xPercent: 80,
    yPercent: 80,
    image: aboutPortTruckImg,
  },
];

export const TRADE_ROUTES: readonly [string, string][] = [
  ['los-angeles', 'north-atlantic'],
  ['north-atlantic', 'sao-paulo'],
  ['north-atlantic', 'london'],
  ['london', 'frankfurt'],
  ['london', 'durban'],
  ['frankfurt', 'dubai'],
  ['durban', 'dubai'],
  ['dubai', 'singapore'],
  ['singapore', 'tokyo'],
  ['singapore', 'sydney'],
];
