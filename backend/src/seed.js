import mongoose from 'mongoose'
import Product from './models/Product.js'
import * as dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: join(__dirname, '../.env') })

const products = [
  {
    id: 'sennheiser-hd800s',
    name: 'HD 800 S',
    tagline: 'Reference open-back headphones',
    category: 'Audio',
    price: '$1,799',
    badge: 'LEGENDARY',
    badgeColor: '#FFD700',
    accentHue: '255,215,0',
    imageSrc: '',
    videoSrc: '',
    stock: 15,
    specs: [
      { key: 'DRIVER',    value: '56 mm ring radiator' },
      { key: 'FREQ',      value: '4 Hz – 51 kHz' },
      { key: 'IMPEDANCE', value: '300 Ω' },
      { key: 'THD',       value: '< 0.02%' },
      { key: 'WEIGHT',    value: '330 g' },
      { key: 'ORIGIN',    value: 'Wedemark, Germany' },
    ],
    description: [
      'The Sennheiser HD 800 S is the benchmark against which all open-back headphones are measured. Its 56 mm ring radiator driver delivers a soundstage of extraordinary width and depth.',
      'Hand-assembled in Wedemark, Germany. The absorber element in the ear cup eliminates the 6 kHz resonance of its predecessor.',
    ],
    variants: ['Black'],
  },
  {
    id: 'sony-a7rv',
    name: 'Alpha 7R V',
    tagline: '61MP full-frame mirrorless',
    category: 'Optics',
    price: '$3,498',
    badge: 'EPIC',
    badgeColor: '#A855F7',
    accentHue: '168,85,247',
    imageSrc: '',
    videoSrc: '',
    stock: 20,
    specs: [
      { key: 'SENSOR',    value: '61 MP BSI CMOS' },
      { key: 'AF POINTS', value: '693 phase-detect' },
      { key: 'VIDEO',     value: '8K 25fps / 4K 120fps' },
      { key: 'STABILISE', value: '8-stop IBIS' },
      { key: 'EVF',       value: '9.44M dot OLED' },
      { key: 'ORIGIN',    value: 'Tokyo, Japan' },
    ],
    description: [
      'The Sony Alpha 7R V pairs a 61-megapixel back-illuminated sensor with a dedicated AI processing chip — a first for a full-frame mirrorless camera.',
      'The 8-stop in-body stabilisation system renders handheld shooting at previously impossible shutter speeds.',
    ],
    variants: ['Black'],
  },
  {
    id: 'lg-oled-pro-27',
    name: 'UltraFine OLED Pro',
    tagline: '27" 4K reference display',
    category: 'Display',
    price: '$3,999',
    badge: 'RARE',
    badgeColor: '#3B82F6',
    accentHue: '59,130,246',
    imageSrc: '',
    videoSrc: '',
    stock: 10,
    specs: [
      { key: 'PANEL',      value: '27" WQHD OLED' },
      { key: 'RESOLUTION', value: '3840 × 2160' },
      { key: 'RESPONSE',   value: '0.1 ms GtG' },
      { key: 'COLOR',      value: '99% DCI-P3' },
      { key: 'DELTA E',    value: '< 2 factory cal.' },
      { key: 'HDR',        value: 'Dolby Vision, HDR10' },
    ],
    description: [
      'The LG UltraFine OLED Pro sets the professional display standard with true per-pixel illumination control and factory-calibrated Delta E < 2.',
      'Every panel ships with an individual calibration report. Infinite contrast — black pixels produce zero light.',
    ],
    variants: ['Matte Black'],
  },
  {
    id: 'herman-miller-aeron',
    name: 'Aeron Chair',
    tagline: 'PostureFit SL ergonomic seating',
    category: 'Furniture',
    price: '$1,695',
    badge: 'EPIC',
    badgeColor: '#10B981',
    accentHue: '16,185,129',
    imageSrc: '',
    videoSrc: '',
    stock: 30,
    specs: [
      { key: 'MESH',      value: '8Z Pellicle® elastomer' },
      { key: 'SIZES',     value: 'A / B / C' },
      { key: 'LUMBAR',    value: 'PostureFit SL dual-pivot' },
      { key: 'ARMRESTS',  value: '4D fully adjustable' },
      { key: 'TILT',      value: 'Forward tilt + recline' },
      { key: 'WARRANTY',  value: '12 years full coverage' },
    ],
    description: [
      'The Herman Miller Aeron has been the reference ergonomic chair for three decades. Its 8Z Pellicle mesh eliminates pressure points that rigid surfaces create.',
      'PostureFit SL supports both sacrum and lumbar simultaneously. Built in Zeeland, Michigan. Built to last a working lifetime.',
    ],
    variants: ['Graphite', 'Carbon', 'Mineral'],
  },
  {
    id: 'caldigit-ts4',
    name: 'CalDigit TS4',
    tagline: 'Thunderbolt 4 dock — 18 ports',
    category: 'Connectivity',
    price: '$379',
    badge: 'RARE',
    badgeColor: '#F97316',
    accentHue: '249,115,22',
    imageSrc: '',
    videoSrc: '',
    stock: 50,
    specs: [
      { key: 'PORTS',     value: '18 total' },
      { key: 'TB4',       value: '3 × 40 Gbps' },
      { key: 'ETHERNET',  value: '2.5 GbE' },
      { key: 'HOST PWR',  value: '98W PD charging' },
      { key: 'VIDEO',     value: 'Dual 6K output' },
      { key: 'AUDIO',     value: '3.5 mm in + out' },
    ],
    description: [
      'The CalDigit TS4 is the most comprehensively connected Thunderbolt 4 dock available — 18 ports, fully passive-cooled.',
      'At 98W host charging, it powers even the most demanding laptops. One cable replaces every peripheral on your desk.',
    ],
    variants: ['Space Grey'],
  },
  {
    id: 'hhkb-hybrid-type-s',
    name: 'HHKB Pro Hybrid',
    tagline: 'Silent Topre electrostatic keyboard',
    category: 'Input',
    price: '$299',
    badge: 'LEGENDARY',
    badgeColor: '#EC4899',
    accentHue: '236,72,153',
    imageSrc: '',
    videoSrc: '',
    stock: 25,
    specs: [
      { key: 'SWITCH',    value: 'Topre 45g electrostatic' },
      { key: 'LAYOUT',    value: '60% — 60 keys' },
      { key: 'WIRELESS',  value: 'Bluetooth 4.2 / USB-C' },
      { key: 'PROFILE',   value: 'Type-S silent' },
      { key: 'WEIGHT',    value: '540 g' },
      { key: 'ORIGIN',    value: 'Tokyo, Japan' },
    ],
    description: [
      'The HHKB Professional Hybrid Type-S has been the choice of engineers and writers who type for a living since 1996. Topre electrostatic switches occupy a category of their own.',
      'The 60% layout eliminates every key that does not contribute to the act of writing. No software required. Nothing to configure.',
    ],
    variants: ['Black', 'White'],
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
