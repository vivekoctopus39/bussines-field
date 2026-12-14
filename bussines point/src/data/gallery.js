/**
 * Gallery / Projects data
 * -----------------------
 * The images below are TEMPORARY reference interiors, used until the
 * client's own project photographs are available.
 *
 * To add real Business Point project photos:
 *   1. Put the photos in  src/assets/gallery/  (jpg / png / webp).
 *   2. Import each one below and add an entry: { src, alt, title, category }.
 *   3. Remove the placeholder entries and set GALLERY_IS_PLACEHOLDER to false
 *      (this removes the "representative images" note on the site).
 */

import g01 from '../assets/images/gallery-01.webp'
import g02 from '../assets/images/gallery-02.webp'
import g03 from '../assets/images/gallery-03.webp'
import g04 from '../assets/images/gallery-04.webp'
import g05 from '../assets/images/gallery-05.webp'
import g06 from '../assets/images/gallery-06.webp'
import g07 from '../assets/images/gallery-07.webp'
import g08 from '../assets/images/gallery-08.webp'
import g09 from '../assets/images/gallery-09.webp'
import g10 from '../assets/images/gallery-10.webp'
import g11 from '../assets/images/gallery-11.webp'
import g12 from '../assets/images/gallery-12.webp'

export const GALLERY_IS_PLACEHOLDER = true

export const galleryItems = [
  { src: g01, title: 'Warm Contemporary Living', category: 'Living', alt: 'Living room with warm lighting, sofa and wooden accents' },
  { src: g03, title: 'Upholstered Bedroom Suite', category: 'Bedroom', alt: 'Bedroom with upholstered bed and dark accent wall' },
  { src: g11, title: 'Bright Family Kitchen', category: 'Kitchen', alt: 'Light modern kitchen with large window and cabinetry' },
  { src: g02, title: 'Green Accent Lounge', category: 'Living', alt: 'Lounge with deep green accent wall and leather sofa' },
  { src: g05, title: 'Monochrome Bath', category: 'Bath', alt: 'Dark modern bathroom with freestanding tub' },
  { src: g10, title: 'Open Dining Space', category: 'Dining', alt: 'Dining area with black table and glass partitions' },
  { src: g04, title: 'Textured Wall Bedroom', category: 'Bedroom', alt: 'Bedroom with dark textured wall and large window' },
  { src: g07, title: 'Navy & Brass Living', category: 'Living', alt: 'Living room with navy wall, brass shelving and leather sofa' },
  { src: g06, title: 'Entryway Console', category: 'Living', alt: 'Entryway with round mirror, console and plants' },
  { src: g09, title: 'Hospitality Guest Room', category: 'Bedroom', alt: 'Hotel-style guest room with tufted sofa and drapes' },
  { src: g08, title: 'Sage Living Corner', category: 'Living', alt: 'Sage-toned living area with wooden console and mirror' },
  { src: g12, title: 'Modern Facade', category: 'Exterior', alt: 'Modern building facade with timber slats at dusk' },
]
