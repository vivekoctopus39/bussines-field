/**
 * Door Hardware catalogue: every product, its specifications and its position
 * on the showcase door. Edit products here; the section reads only this file.
 *
 * Leave out any specification that is not confirmed. The page then shows
 * "On enquiry" instead of a guess.
 */

import imgHinges from '../assets/images/door-hardware/hinges.webp'
import imgTowerBolt from '../assets/images/door-hardware/tower-bolt.webp'
import imgAldrop from '../assets/images/door-hardware/aldrop.webp'
import imgStopper from '../assets/images/door-hardware/door-stopper.webp'
import imgSilencer from '../assets/images/door-hardware/door-silencer.webp'
import imgEye from '../assets/images/door-hardware/door-eye.webp'
import imgCloser from '../assets/images/door-hardware/door-closer.webp'
import imgLatch from '../assets/images/door-hardware/baby-latch.webp'
import imgChain from '../assets/images/door-hardware/door-chain.webp'
import imgLock from '../assets/images/door-hardware/door-lock.webp'

/** CSS fill for each colour / finish name used below. */
export const finishSwatches = {
  Steel: 'linear-gradient(135deg, #f1f1ef, #a9a9a6 55%, #dcdcd9)',
  SS: 'linear-gradient(135deg, #f1f1ef, #a9a9a6 55%, #dcdcd9)',
  Golden: 'linear-gradient(135deg, #f8e3a6, #c8963a 55%, #ecca7c)',
  Gold: 'linear-gradient(135deg, #f8e3a6, #c8963a 55%, #ecca7c)',
  'Rose Gold': 'linear-gradient(135deg, #f7d5c6, #c08168 55%, #e9b8a4)',
  Brass: 'linear-gradient(135deg, #e6cc85, #97742c 55%, #c9a95a)',
  Antique: 'linear-gradient(135deg, #a58654, #4c3820 55%, #7d6239)',
  Black: 'linear-gradient(135deg, #55524f, #131211 55%, #33302e)',
}

/**
 * `marker` places the product on the door image, in % of the square showcase:
 *   side   → which side of the door the label sits on
 *   x, y   → tip of the arrow
 *   labelY → vertical centre of the label (defaults to y)
 */
export const doorProducts = [
  {
    id: 'hinges',
    name: 'Hinges',
    image: imgHinges,
    imageAlt: 'Golden butt hinge with countersunk screw holes',
    materials: ['Stainless Steel (SS), 12 Gauge'],
    sizes: ['3"', '4"', '5"', '6"'],
    colours: ['Steel', 'Golden', 'Rose Gold', 'Brass', 'Black'],
    marker: { side: 'right', x: 71.4, y: 53.4 },
  },
  {
    id: 'tower-bolt',
    name: 'Tower Bolt',
    image: imgTowerBolt,
    imageAlt: 'Golden tower bolt with sliding rod and keeper',
    materials: ['Aluminium', 'Brass', 'Steel'],
    sizes: ['3"', '4"', '6"', '8"', '12"', '18"'],
    colours: ['SS', 'Antique', 'Gold', 'Rose Gold'],
    marker: { side: 'left', x: 32.9, y: 19.4 },
  },
  {
    id: 'aldrop',
    name: 'Aldrop',
    image: imgAldrop,
    imageAlt: 'Brass aldrop with heavy sliding bolt and padlock hasp',
    materials: ['Aluminium', 'Brass', 'Steel'],
    sizes: ['8"', '10"', '12"', '14"'],
    colours: ['Steel', 'Brass', 'Antique'],
    marker: { side: 'left', x: 28.8, y: 48.4 },
  },
  {
    id: 'door-stopper',
    name: 'Door Stopper',
    image: imgStopper,
    imageAlt: 'Brass foot-operated door stopper with rubber foot',
    materials: ['Aluminium', 'Steel', 'Brass'],
    marker: { side: 'left', x: 37.3, y: 87.8 },
  },
  {
    id: 'door-silencer',
    name: 'Door Silencer',
    image: imgSilencer,
    imageAlt: 'Magnetic door silencer with rubber buffer and keeper',
    materials: ['Aluminium', 'Steel', 'Brass'],
    types: ['Magnetic', 'Normal', 'Spring'],
    marker: { side: 'right', x: 63.8, y: 90.2 },
  },
  {
    id: 'door-eye',
    name: 'Door Eye',
    image: imgEye,
    imageAlt: 'Door eye viewers showing the glass lens and threaded barrel',
    materials: ['Steel', 'Brass'],
    marker: { side: 'right', x: 51.4, y: 32.9 },
  },
  {
    id: 'door-closer',
    name: 'Hydraulic Door Closer',
    image: imgCloser,
    imageAlt: 'Hydraulic door closer with aluminium body and folding arm',
    materials: ['Aluminium Body'],
    marker: { side: 'right', x: 65.9, y: 14.0 },
  },
  {
    id: 'baby-latch',
    name: 'Baby Latch',
    image: imgLatch,
    imageAlt: 'Golden baby latch with thumb turn and keeper',
    usage: 'Bathroom',
    colours: ['SS', 'Gold', 'Brass', 'Rose Gold'],
    marker: { side: 'left', x: 29.3, y: 72.3 },
  },
  {
    id: 'door-chain',
    name: 'Door Chain',
    image: imgChain,
    imageAlt: 'Golden security door chain with slide track',
    usage: 'Security Chain',
    materials: ['Steel', 'Brass'],
    colours: ['SS', 'Brass', 'Gold', 'Rose Gold'],
    marker: { side: 'left', x: 28.2, y: 36.8 },
  },
  {
    id: 'door-lock',
    name: 'Door Lock',
    image: imgLock,
    imageAlt: 'Golden plate lock, mortise lock, rose handle lock and cylindrical round lock',
    types: ['Mortise Lock', 'Cylindrical Round Lock', 'Plate Lock', 'Rose Handle Lock'],
    colours: ['Steel', 'Golden', 'Rose Gold'],
    moreColours: true,
    marker: { side: 'left', x: 32.5, y: 58.2 },
  },
]
