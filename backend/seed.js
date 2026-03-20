const mongoose = require('mongoose')
const Product = require('./models/Product')
require('dotenv').config()

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB for seeding')
    
    await Product.deleteMany({}) // Clear existing
    
    const sampleProducts = [
      {
        name: 'Venom Hoodie Black',
        price: 2999,
        description: 'Premium cotton Venom hoodie with iconic logo',
        image: 'placeholder-hoodie.jpg',
        category: 'hoodies',
        sizes: ['S', 'M', 'L', 'XL']
      },
      {
        name: 'Venom T-Shirt White',
        price: 1299,
        description: 'Breathable Venom graphic tee',
        image: 'placeholder-tshirt.jpg',
        category: 'tshirts',
        sizes: ['S', 'M', 'L', 'XL']
      },
      {
        name: 'Venom Cargo Pants',
        price: 3999,
        description: 'Tactical cargo pants with Venom branding',
        image: 'placeholder-pants.jpg',
        category: 'pants',
        sizes: ['30', '32', '34', '36']
      }
    ]
    
    await Product.insertMany(sampleProducts)
    console.log('✅ 3 sample products seeded!')
    process.exit(0)
  })
  .catch(err => {
    console.error('Seed error:', err)
    process.exit(1)
  })
