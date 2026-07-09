import mongoose from 'mongoose'
import Product from './models/Product.js'
import User from './models/User.js'
import * as dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: join(__dirname, '../.env') })

const products = [
  {
    id: 'airpods-max',
    name: 'AirPods Max',
    tagline: 'Over-ear headphones, reimagined',
    category: 'Audio',
    price: '$549',
    badge: 'EPIC',
    badgeColor: '#A855F7',
    accentHue: '168,85,247',
    imageSrc: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-max-compare-202409?wid=420&hei=500&fmt=jpeg&qlt=90&.v=MGJ3WGNoS1hJZng5ZTNiUkNNckE1WUNLYUZJYzNlb2M5YWlUSmxDUFM0VU1zMnAyYWJvaWNXR0hyZHB2dmJDMmdsbGZlRHV0Q3JlbHJxWXRlWjZpMnFLMWZobVVoS25GeGxET3FhTGFDUFE',
    videoSrc: '',
    stock: 80,
    specs: [
      { key: 'DRIVER',  value: '40 mm Apple-designed' },
      { key: 'CHIP',    value: 'Apple H2' },
      { key: 'ANC',     value: 'Adaptive Transparency' },
      { key: 'AUDIO',   value: 'Personalized Spatial Audio' },
      { key: 'BATTERY', value: '30 h (ANC on)' },
      { key: 'PORT',    value: 'USB-C' },
    ],
    description: [
      'AirPods Max combine high-fidelity audio with industry-leading Active Noise Cancellation. Custom-built 40 mm drivers and the Apple H2 chip deliver Personalized Spatial Audio with dynamic head tracking.',
      'The anodised aluminium ear cups and stainless steel headband are engineered for comfort across extended listening sessions.',
    ],
    variants: ['Midnight', 'Starlight', 'Blue', 'Purple', 'Orange'],
  },
  {
    id: 'iphone-16-pro-max',
    name: 'iPhone 16 Pro Max',
    tagline: 'A18 Pro. Built for Apple Intelligence.',
    category: 'Devices',
    price: '$1,199',
    badge: 'LEGENDARY',
    badgeColor: '#FFD700',
    accentHue: '255,215,0',
    imageSrc: 'https://www.apple.com/v/iphone/home/cj/images/overview/select/iphone_16__b6tkv86m2gc2_large.jpg',
    videoSrc: '',
    stock: 200,
    specs: [
      { key: 'CHIP',    value: 'A18 Pro (3nm)' },
      { key: 'DISPLAY', value: '6.9" Super Retina XDR' },
      { key: 'CAMERA',  value: '48 MP Fusion + 5× Tele' },
      { key: 'VIDEO',   value: '4K 120fps Dolby Vision' },
      { key: 'BATTERY', value: 'Up to 33 h video' },
      { key: 'BUILD',   value: 'Grade 5 Titanium' },
    ],
    description: [
      'iPhone 16 Pro Max features the A18 Pro chip — the most powerful chip ever in a smartphone. Built for Apple Intelligence, it enables on-device AI that is private by design.',
      'The Grade 5 Titanium frame is stronger and lighter than steel. Camera Control gives you a dedicated hardware button for photo and video capture.',
    ],
    variants: ['Black Titanium', 'White Titanium', 'Natural Titanium', 'Desert Titanium'],
  },
  {
    id: 'macbook-pro-16-m4-max',
    name: 'MacBook Pro 16"',
    tagline: 'M4 Max. Supercharged for pros.',
    category: 'Laptops',
    price: '$3,499',
    badge: 'LEGENDARY',
    badgeColor: '#FFD700',
    accentHue: '255,215,0',
    imageSrc: 'https://www.apple.com/v/macbook-pro/ax/images/overview/product-viewer/pv_hero_endframe__gc89p7dw1syi_large.jpg',
    videoSrc: '',
    stock: 50,
    specs: [
      { key: 'CHIP',    value: 'Apple M4 Max' },
      { key: 'CPU',     value: '16-core (12P + 4E)' },
      { key: 'GPU',     value: '40-core' },
      { key: 'MEMORY',  value: 'Up to 128 GB unified' },
      { key: 'DISPLAY', value: '16.2" Liquid Retina XDR' },
      { key: 'BATTERY', value: 'Up to 24 h' },
    ],
    description: [
      'MacBook Pro with M4 Max delivers up to 4× faster performance than the fastest Intel-based MacBook Pro. The 40-core GPU handles complex 3D renders, ProRes video transcoding, and ML workloads.',
      'Up to 128 GB of unified memory ensures no task is ever memory-constrained. The Liquid Retina XDR display reaches 1000 nits sustained brightness.',
    ],
    variants: ['Space Black', 'Silver'],
  },
  {
    id: 'apple-vision-pro',
    name: 'Apple Vision Pro',
    tagline: 'Spatial computing. Now real.',
    category: 'Vision',
    price: '$3,499',
    badge: 'RARE',
    badgeColor: '#3B82F6',
    accentHue: '59,130,246',
    imageSrc: 'https://www.apple.com/v/apple-vision-pro/k/images/overview/hero/hero__cvgr5aj1ttsi_large.jpg',
    videoSrc: '',
    stock: 30,
    specs: [
      { key: 'CHIPS',   value: 'M2 + R1' },
      { key: 'DISPLAY', value: 'Micro-OLED 23M pixels' },
      { key: 'TRACK',   value: 'Eyes · Hands · Voice' },
      { key: 'CAMERAS', value: '12 cameras, 5 sensors' },
      { key: 'AUDIO',   value: 'Spatial Audio per ear' },
      { key: 'BUILD',   value: 'Aluminium + glass' },
    ],
    description: [
      'Apple Vision Pro is a spatial computer that seamlessly blends digital content with the physical world. Two ultra-high-resolution micro-OLED displays pack 23 million pixels into lenses the size of a postage stamp.',
      'The R1 chip processes camera, sensor, and microphone input in 12 milliseconds. visionOS apps exist in the space around you.',
    ],
    variants: ['Aluminium with Light Seal'],
  },
  {
    id: 'ipad-pro-m4',
    name: 'iPad Pro 13"',
    tagline: 'Thin. Powerful. Beyond belief.',
    category: 'Tablets',
    price: '$1,299',
    badge: 'EPIC',
    badgeColor: '#10B981',
    accentHue: '16,185,129',
    imageSrc: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-compare-header-pro-202405?wid=392&hei=398&fmt=png-alpha&.v=bk5Ha2llcUlIczRSRUt0WDVzK2I3aEpsdjhCN0cycWFLRklRalhsdmV1Y1k2Q3FubUg1cC93VlMzQkExalhMSzAzOVFHb3N0MkVmS01ZcFh0d1Y4R21yc3hpVFRmZnBDMzlsazg4c2M0Vk0',
    videoSrc: '',
    stock: 100,
    specs: [
      { key: 'CHIP',      value: 'Apple M4' },
      { key: 'DISPLAY',   value: '13" Ultra Retina XDR' },
      { key: 'THICKNESS', value: '5.1 mm' },
      { key: 'CAMERA',    value: '12 MP · 4K video' },
      { key: 'PENCIL',    value: 'Apple Pencil Pro' },
      { key: 'PORT',      value: 'Thunderbolt / USB 4' },
    ],
    description: [
      'iPad Pro with M4 is the thinnest Apple product ever made at just 5.1 mm. The tandem OLED display stacks two OLED panels for 1000 nits full-screen brightness and true blacks.',
      'The M4 chip delivers desktop-class performance. With Apple Pencil Pro and Magic Keyboard, iPad Pro becomes a fully capable creative workstation.',
    ],
    variants: ['Space Black', 'Silver'],
  },
  {
    id: 'pro-display-xdr',
    name: 'Pro Display XDR',
    tagline: 'Extreme Dynamic Range. Pro reference.',
    category: 'Display',
    price: '$4,999',
    badge: 'RARE',
    badgeColor: '#F97316',
    accentHue: '249,115,22',
    imageSrc: 'https://www.apple.com/v/studio-display-xdr/b/images/overview/design/design_pf__edgw99a5y5yu_large.jpg',
    videoSrc: '',
    stock: 25,
    specs: [
      { key: 'PANEL',      value: '32" IPS LCD' },
      { key: 'RESOLUTION', value: '6K 6016 × 3384' },
      { key: 'BRIGHTNESS', value: '1000 nits sustained' },
      { key: 'CONTRAST',   value: '1,000,000:1' },
      { key: 'COLOR',      value: 'P3 wide, 10-bit' },
      { key: 'STAND',      value: 'Pro Stand included' },
    ],
    description: [
      'Pro Display XDR delivers extreme dynamic range at 1000 nits sustained and 1,000,000:1 contrast ratio — redefining what a professional display can be.',
      'The nano-texture glass option eliminates glare in the most demanding lighting environments. Paired with Pro Stand, it adjusts to any angle with a single hand.',
    ],
    variants: ['Standard Glass', 'Nano-texture Glass'],
  },
]

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI)
  console.log('Connected to MongoDB')

  await Product.deleteMany({})
  await Product.insertMany(products)
  console.log(`Seeded ${products.length} products`)

  // Create admin user if not already present
  const adminEmail = 'admin@noir.studio'
  const existing = await User.findOne({ email: adminEmail })
  if (!existing) {
    const admin = new User({ name: 'Admin', email: adminEmail, password: 'admin123', role: 'admin' })
    await admin.save()
    console.log(`Admin user created: ${adminEmail} / admin123`)
  } else {
    console.log(`Admin user already exists: ${adminEmail}`)
  }

  await mongoose.disconnect()
  console.log('Done')
}

seed().catch(err => { console.error(err); process.exit(1) })
