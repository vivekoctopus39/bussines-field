/**
 * Central business data for the Business Point website.
 * Update contact details, categories and copy here — every page reads from this file.
 */

import catFurniture from '../assets/images/cat-furniture.webp'
import catDoor from '../assets/images/cat-door.jpg'
import catWindow from '../assets/images/cat-window.webp'
import catKitchen from '../assets/images/cat-kitchen.webp'
import catCeiling from '../assets/images/cat-ceiling.webp'
import catPanelling from '../assets/images/cat-panelling.webp'
import catFlooring from '../assets/images/cat-flooring.webp'

import appHome from '../assets/images/app-home.webp'
import appHotel from '../assets/images/app-hotel.webp'
import appHospital from '../assets/images/app-hospital.webp'
import appOffice from '../assets/images/app-office.webp'
import appEducation from '../assets/images/app-education.webp'
import appCommercial from '../assets/images/app-commercial.webp'

/* ------------------------------------------------------------------ */
/* Business details                                                    */
/* ------------------------------------------------------------------ */

export const business = {
  name: 'Business Point',
  tagline: 'Everything Interior. Under One Roof.',
  shortDescription:
    'Your trusted destination for furniture hardware, interior décor, modular kitchen accessories and building interior materials in Siliguri.',
  address: {
    lines: ['Church Road, 10 Janta Nagar', 'Siliguri – 734001', 'District Darjeeling, West Bengal, India'],
    short: 'Church Road, Siliguri – 734001',
  },
  // Number used for every WhatsApp button (country code + number, digits only)
  whatsapp: { display: '74076 44508', number: '917407644508' },
  phones: [
    { display: '95630 98884', tel: '+919563098884' },
    { display: '98004 44972', tel: '+919800444972' },
  ],
  contactPerson: { name: 'Bhabananda Saha', display: '94762 96084', tel: '+919476296084' },
  /**
   * Google Maps: the embed currently searches the business address.
   * Once the exact pin is verified, replace `mapQuery` with the precise
   * place name or "lat,lng" coordinates (e.g. '26.7100,88.4280').
   */
  mapQuery: 'Church Road, Janta Nagar, Siliguri, West Bengal 734001',
}

export const whatsappLink = (message = 'Hello Business Point, I would like to know more about your products.') =>
  `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(message)}`

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapQuery)}`

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Modular Kitchen', to: '/modular-kitchen' },
  { label: 'Applications', to: '/applications' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
]

/* ------------------------------------------------------------------ */
/* Values / trust points                                               */
/* ------------------------------------------------------------------ */

export const values = [
  {
    icon: 'quality',
    title: 'Quality Products',
    text: 'Carefully chosen hardware and interior materials made for everyday use and lasting performance.',
  },
  {
    icon: 'handshake',
    title: 'Honest Dealing',
    text: 'Clear advice, transparent pricing and straightforward guidance on what your space really needs.',
  },
  {
    icon: 'tag',
    title: 'Best Price',
    text: 'Competitive pricing across our range, so you can plan your interiors with confidence.',
  },
  {
    icon: 'headset',
    title: 'After-Sales Service',
    text: 'We stay with you after the purchase — reach out any time for help and support.',
  },
  {
    icon: 'shield',
    title: 'Warranty',
    text: 'Products backed by the applicable warranty, for added peace of mind on every fitting.',
  },
  {
    icon: 'users',
    title: 'Customer Trust',
    text: 'Homeowners, carpenters, designers and businesses rely on us for their interior requirements.',
  },
]

/* ------------------------------------------------------------------ */
/* Product categories                                                  */
/* Sub-categories and individual products can be added later via the   */
/* optional `items` array on each category.                            */
/* ------------------------------------------------------------------ */

export const categories = [
  {
    id: 'furniture-hardware',
    name: 'Furniture Hardware',
    short: 'Essential fittings that make furniture work smoothly and look refined.',
    description:
      'Hardware for wardrobes, cabinets, beds and storage units — the fittings that bring function and finish to every piece of furniture.',
    image: catFurniture,
    imageAlt: 'Dark cabinetry with slim metal handles',
  },
  {
    id: 'door-hardware',
    name: 'Door Hardware',
    short: 'Reliable fittings for doors that open, close and lock with confidence.',
    description:
      'Fittings for main doors, room doors and bathroom doors — chosen for daily reliability, security and a clean, finished look.',
    image: catDoor,
    imageAlt: 'Carved wooden main door in a marble entrance with wall lights and potted plants',
    // Categories with a `page` get a "View Products" button to their own catalogue
    page: '/products/door-hardware',
  },
  {
    id: 'window-hardware',
    name: 'Window Hardware',
    short: 'Fittings for windows that operate smoothly and stay secure.',
    description:
      'Hardware for windows across homes and commercial buildings, selected for smooth operation and durability.',
    image: catWindow,
    imageAlt: 'Living room with tall black-framed arched windows',
  },
  {
    id: 'kitchen-hardware',
    name: 'Kitchen Hardware & Accessories',
    short: 'Smart fittings and accessories for organised, efficient kitchens.',
    description:
      'Hardware and accessories for modular kitchens that help make storage organised, access easy and everyday cooking more efficient.',
    image: catKitchen,
    imageAlt: 'Kitchen with brass tap, marble counter and cabinet handles',
  },
  {
    id: 'ceiling-products',
    name: 'Ceiling Products',
    short: 'Materials for clean, modern and well-finished ceilings.',
    description:
      'Ceiling materials for residential and commercial interiors — for a neat, finished look overhead.',
    image: catCeiling,
    imageAlt: 'Wooden ceiling with a modern pendant light over a dining table',
  },
  {
    id: 'wall-panelling',
    name: 'Wall Panelling Products',
    short: 'Panelling that adds texture, warmth and character to walls.',
    description:
      'Wall panelling options for feature walls, living spaces, offices and hospitality interiors.',
    image: catPanelling,
    imageAlt: 'Fluted wooden wall panelling beside dark cabinetry',
  },
  {
    id: 'flooring',
    name: 'Flooring Products',
    short: 'Flooring that sets the tone for the entire space.',
    description:
      'Flooring products for homes and commercial spaces, chosen for appearance and everyday durability.',
    image: catFlooring,
    imageAlt: 'Bright room with herringbone wooden flooring',
  },
]

/* ------------------------------------------------------------------ */
/* Furniture base materials                                            */
/* ------------------------------------------------------------------ */

export const plywoodBrands = ['Century', 'Green', 'Astral', 'Merry Gold', 'Himply']

export const plywoodGrades = [
  { code: 'MR', name: 'Moisture Resistant', use: 'Commonly used for interior furniture in dry areas.' },
  { code: 'BWR', name: 'Boiling Water Resistant', use: 'Commonly chosen for kitchens and areas with higher moisture.' },
  { code: 'BWP', name: 'Boiling Water Proof', use: 'Commonly preferred where exposure to water is frequent.' },
]

export const otherMaterials = [
  { name: 'HDMR', note: 'High Density Moisture Resistant board' },
  { name: 'MDF Board', note: 'Medium Density Fibreboard' },
  { name: 'UPVC Board', note: 'Board for moisture-prone applications' },
  { name: 'Flush Door', note: 'Doors for homes and commercial spaces' },
  { name: 'Laminates', note: 'Decorative surface finishes' },
  { name: 'Inner Mica', note: 'Inner laminate for cabinet interiors' },
]

/* ------------------------------------------------------------------ */
/* Applications                                                        */
/* ------------------------------------------------------------------ */

export const applications = [
  {
    id: 'home',
    name: 'Home',
    icon: 'home',
    image: appHome,
    text: 'Living rooms, bedrooms, wardrobes and kitchens finished with dependable hardware and materials.',
    needs: ['Furniture & wardrobe hardware', 'Modular kitchens', 'Doors, panelling & flooring'],
  },
  {
    id: 'hotel',
    name: 'Hotel',
    icon: 'bed',
    image: appHotel,
    text: 'Guest rooms, lobbies and restaurants that need a refined look and hard-wearing fittings.',
    needs: ['Door & furniture hardware', 'Wall panelling', 'Ceiling & flooring'],
  },
  {
    id: 'hospital',
    name: 'Hospital',
    icon: 'hospital',
    image: appHospital,
    text: 'Clean, functional interiors for receptions, wards and consultation rooms.',
    needs: ['Door & window hardware', 'Boards & laminates', 'Ceiling products'],
  },
  {
    id: 'office',
    name: 'Office',
    icon: 'briefcase',
    image: appOffice,
    text: 'Workstations, cabins and meeting rooms built for productivity and a professional image.',
    needs: ['Furniture hardware', 'Plywood & boards', 'Panelling & ceilings'],
  },
  {
    id: 'education',
    name: 'Educational Institutions',
    icon: 'school',
    image: appEducation,
    text: 'Classrooms, libraries and staff rooms that need durable, easy-to-maintain interiors.',
    needs: ['Furniture hardware', 'Doors & windows', 'Flooring & ceilings'],
  },
  {
    id: 'commercial',
    name: 'Commercial Spaces',
    icon: 'store',
    image: appCommercial,
    text: 'Showrooms, retail stores and commercial interiors designed to impress customers.',
    needs: ['Display furniture hardware', 'Wall panelling', 'Laminates & flooring'],
  },
]

/* ------------------------------------------------------------------ */
/* Modular kitchen                                                     */
/* ------------------------------------------------------------------ */

export const kitchenProcess = [
  { title: 'Site Measurement', text: 'We take accurate measurements of your kitchen space before anything is planned.' },
  { title: 'Layout Demo', text: 'We walk you through a layout demo so you can see how the kitchen will work.' },
  { title: 'Material & Hardware Selection', text: 'Choose boards, finishes, hardware and accessories to suit your style and budget.' },
  { title: 'Installation', text: 'Cabinets, fittings and accessories are installed with care.' },
  { title: 'Final Finishing', text: 'Every detail is checked and finished before the kitchen is handed over to you.' },
]

export const kitchenLayouts = ['L-Shaped', 'U-Shaped', 'Parallel', 'Straight', 'Island']
