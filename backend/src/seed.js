import mongoose from 'mongoose'
import Product from './models/Product.js'
import * as dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: join(__dirname, '../.env') })

const products = [
  {
    id: 'apex-x1',
    name: 'APEX X1',
    tagline: 'Precision engineered for the few',
    category: 'DEVICES',
    price: '$2,400',
    badge: 'LEGENDARY',
    badgeColor: '#c084fc',
    accentHue: '192, 132, 252',
    imageSrc: '',
    videoSrc: '',
    stock: 12,
    specs: [
      { key: 'MATERIAL', value: 'Grade 5 Titanium' },
      { key: 'WEIGHT',   value: '142g' },
      { key: 'FINISH',   value: 'Matte Obsidian' },
      { key: 'ORIGIN',   value: 'Tokyo, JP' },
    ],
    description: [
      'Machined from a single billet of aerospace-grade titanium.',
      'Every surface finished by hand over 72 hours.',
    ],
    variants: ['Obsidian', 'Void', 'Platinum'],
  },
  {
    id: 'void-mk2',
    name: 'VOID MK II',
    tagline: 'Absence as aesthetic',
    category: 'DEVICES',
    price: '$1,800',
    badge: 'EPIC',
    badgeColor: '#67e8f9',
    accentHue: '103, 232, 249',
    imageSrc: '',
    videoSrc: '',
    stock: 24,
    specs: [
      { key: 'MATERIAL', value: 'Carbon Composite' },
      { key: 'WEIGHT',   value: '98g' },
      { key: 'FINISH',   value: 'Satin Black' },
      { key: 'ORIGIN',   value: 'Berlin, DE' },
    ],
    description: [
      'Second generation of the award-winning VOID series.',
      'Carbon composite shell with zero visible fasteners.',
    ],
    variants: ['Stealth', 'Midnight'],
  },
  {
    id: 'cipher-s',
    name: 'CIPHER S',
    tagline: 'Signal without noise',
    category: 'AUDIO',
    price: '$3,200',
    badge: 'RARE',
    badgeColor: '#34d399',
    accentHue: '52, 211, 153',
    imageSrc: '',
    videoSrc: '',
    stock: 8,
    specs: [
      { key: 'DRIVER',    value: '40mm Beryllium' },
      { key: 'IMPEDANCE', value: '32Ω' },
      { key: 'FREQ',      value: '5Hz – 40kHz' },
      { key: 'ORIGIN',    value: 'Zurich, CH' },
    ],
    description: [
      'Beryllium drivers deliver uncompromised frequency response.',
      'Hand-stitched lambskin earcups. Zero plastic in the chassis.',
    ],
    variants: ['Stealth', 'Ivory'],
  },
  {
    id: 'lumen-pro',
    name: 'LUMEN PRO',
    tagline: 'Light, controlled',
    category: 'WORKSPACE',
    price: '$890',
    badge: 'UNCOMMON',
    badgeColor: '#fbbf24',
    accentHue: '251, 191, 36',
    imageSrc: '',
    videoSrc: '',
    stock: 45,
    specs: [
      { key: 'LUMENS',  value: '2400lm' },
      { key: 'CRI',     value: '99+' },
      { key: 'TEMP',    value: '2700K–6500K' },
      { key: 'ORIGIN',  value: 'Copenhagen, DK' },
    ],
    description: [
      'Studio-grade lighting in a minimal form factor.',
      'CRI 99+ for true colour accuracy. Wireless control.',
    ],
    variants: ['Black', 'White'],
  },
  {
    id: 'nexus-hub',
    name: 'NEXUS HUB',
    tagline: 'Every port, no compromise',
    category: 'CONNECTIVITY',
    price: '$640',
    badge: 'UNCOMMON',
    badgeColor: '#fb923c',
    accentHue: '251, 146, 60',
    imageSrc: '',
    videoSrc: '',
    stock: 60,
    specs: [
      { key: 'PORTS',    value: '12-in-1' },
      { key: 'POWER',    value: '100W PD' },
      { key: 'MATERIAL', value: 'Anodised Aluminium' },
      { key: 'ORIGIN',   value: 'Shenzhen, CN' },
    ],
    description: [
      '12 ports. One surface. Zero cable chaos.',
      'Thunderbolt 4, 10Gbps USB-A, dual 4K HDMI.',
    ],
    variants: ['Space Grey', 'Midnight Black'],
  },
  {
    id: 'arc-chair',
    name: 'ARC CHAIR',
    tagline: 'Sit in the architecture',
    category: 'FURNITURE',
    price: '$4,800',
    badge: 'LEGENDARY',
    badgeColor: '#f472b6',
    accentHue: '244, 114, 182',
    imageSrc: '',
    videoSrc: '',
    stock: 5,
    specs: [
      { key: 'FRAME',    value: 'Bent Steel + Ash' },
      { key: 'UPHOLSTERY', value: 'Full-grain Leather' },
      { key: 'WEIGHT',   value: '18kg' },
      { key: 'ORIGIN',   value: 'Milan, IT' },
    ],
    description: [
      'Designed in collaboration with Studio Muller, Milan.',
      'Arc-bent steel frame with hand-selected solid ash accents.',
    ],
    variants: ['Black Leather', 'Cognac Leather', 'Natural Ash'],
  },
]

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI)
  console.log('Connected to MongoDB')

  await Product.deleteMany({})
  await Product.insertMany(products)
  console.log(`Seeded ${products.length} products`)

  await mongoose.disconnect()
  console.log('Done')
}

seed().catch(err => { console.error(err); process.exit(1) })
