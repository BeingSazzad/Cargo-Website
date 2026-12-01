import aboutPortTruckImg from '../assets/about-port-truck.jpg';
import aboutWarehouseImg from '../assets/about-warehouse.jpg';
import avatarElenaImg from '../assets/avatar-elena.jpg';
import blog1Img from '../assets/blog-1.jpg';
import blog2Img from '../assets/blog-2.png';
import logo1Img from '../assets/logo-1.png';
import logo2Img from '../assets/logo-2.png';
import logo3Img from '../assets/logo-3.png';
import logo4Img from '../assets/logo-4.png';
import logo5Img from '../assets/logo-5.png';
import serviceTruckImg from '../assets/service-truck.png';
import testimonialSlide1Img from '../assets/testimonial-slide-1.jpg';
import testimonialSlide2Img from '../assets/testimonial-slide-2.jpg';
import testimonialSlide3Img from '../assets/testimonial-slide-3.jpg';
import trustedClient1Img from '../assets/trusted-client-1.png';
import trustedClient2Img from '../assets/trusted-client-2.png';
import trustedClient3Img from '../assets/trusted-client-3.png';
import whyChoosePortImg from '../assets/why-choose-port.jpg';
import whyIcon1Svg from '../assets/why-icon-1.svg';
import whyIcon2Svg from '../assets/why-icon-2.svg';
import whyIcon3Svg from '../assets/why-icon-3.svg';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tags: string[];
  description: string;
  image: string;
}

export interface StepItem {
  number: string;
  timing: string;
  title: string;
  description: string;
  highlights: [string, string];
}

export interface TestimonialItem {
  id: number;
  tag: string;
  quote: string;
  name: string;
  role: string;
  rating: string;
  avatar: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  fullText: string;
  image: string;
}

export const PARTNER_LOGOS = [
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
    title: 'Ocean & Air Shipping',
    tags: ['Sea Freight', 'Air Cargo', 'Trucking'],
    description:
      'Ship full containers by sea, urgent parcels by air, or pallets by truck.',
    image: serviceTruckImg,
  },
  {
    id: 'warehousing',
    number: '02',
    title: 'Warehouse Storage',
    tags: ['Safe Storage', 'Sorting', 'Insured'],
    description:
      'Store goods near major ports, sort boxes, and get pallets ready for delivery.',
    image: aboutWarehouseImg,
  },
  {
    id: 'global',
    number: '03',
    title: 'Customs Clearance',
    tags: ['Paperwork', 'Import/Export', 'Fast Release'],
    description:
      'We file your customs forms and clear border taxes before your ship arrives.',
    image: whyChoosePortImg,
  },
  {
    id: 'tracking',
    number: '04',
    title: 'Live Order Tracking',
    tags: ['Live Map', 'Alerts', 'Updates'],
    description:
      'See where your shipment is right now and get updates at every stop.',
    image: aboutPortTruckImg,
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
    question: 'How can I track my shipment?',
    answer:
      'Send your shipment ID through our Contact form or ask your assigned coordinator to see live container stops and delivery updates.',
  },
  {
    id: 'pickup-speed',
    question: 'How fast can you pick up and ship my cargo?',
    answer:
      'In most port cities, we pick up within 24 to 48 hours of booking. Ocean shipments take 12 to 28 days depending on the route, and air cargo arrives in 2 to 5 days.',
  },
  {
    id: 'pricing-quote',
    question: 'How much does shipping cost and how do I get a price?',
    answer:
      'Pricing depends on box weight, container size, and route. Request a quote from our contact form with your pickup city, drop-off city, and cargo weight to get a clear price breakdown.',
  },
  {
    id: 'customs-taxes',
    question: 'Do you handle customs forms and import taxes?',
    answer:
      'Yes. Our customs team prepares your export and import papers, checks duty rates ahead of time, and clears your goods at the port so trucks can pick them up right away.',
  },
  {
    id: 'door-warehouse',
    question: 'Do you offer door-to-door delivery and warehouse storage?',
    answer:
      'Yes. We can store your pallets in port-side warehouses, sort boxes, and deliver straight to your factory or store.',
  },
  {
    id: 'cargo-protection',
    question: 'What happens if my shipment is delayed or damaged?',
    answer:
      'We seal every container, track each stop live, and alert you right away if a port delays a ship. You can also add full cargo insurance covering 100% of your goods value.',
  },
  {
    id: 'minimum-shipment',
    question: 'Can I ship small loads without booking a full container?',
    answer:
      'Yes. With shared container shipping (LCL), you only pay for the pallet space and weight your boxes use inside the container.',
  },
  {
    id: 'fragile-packing',
    question: 'Do you help pack fragile or heavy equipment?',
    answer:
      'Yes. Our warehouse team crates machinery, secures heavy pallets, and adds shock-safe padding before loading onto trucks, ships, or planes.',
  },
  {
    id: 'required-documents',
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
];
