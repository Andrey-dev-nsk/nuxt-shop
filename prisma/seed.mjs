import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.cartItem.deleteMany()
  await prisma.cart.deleteMany()
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()
  await prisma.post.deleteMany()

  const men = await prisma.category.create({ data: { name: 'Men', slug: 'men' } })
  const women = await prisma.category.create({ data: { name: 'Women', slug: 'women' } })
  const kids = await prisma.category.create({ data: { name: 'Kids', slug: 'kids' } })
  const accessories = await prisma.category.create({ data: { name: 'Accessories', slug: 'accessories' } })

  await prisma.product.createMany({
    data: [
      {
        title: 'Skyline Straight Jeans',
        slug: 'skyline-straight-jeans',
        price: 69.90,
        image: '/product/jeans01.png',
        description: 'Classic straight-fit denim crafted from durable organic cotton.',
        isBestSeller: true,
        categoryId: men.id
      },
      {
        title: 'Deep Navy Hoodie',
        slug: 'deep-navy-hoodie',
        price: 62.90,
        image: '/product/hoodie.png',
        description: 'Heavyweight fleece hoodie with a relaxed everyday silhouette.',
        isBestSeller: true,
        categoryId: men.id
      },
      {
        title: 'Cloud Fleece Joggers',
        slug: 'cloud-fleece-joggers',
        price: 49.90,
        image: '/product/joggers.png',
        description: 'Soft brushed cotton joggers built for all-day comfort.',
        isBestSeller: true,
        categoryId: women.id
      },
      {
        title: 'Cocoa Classic Tee',
        slug: 'cocoa-classic-tee',
        price: 29.90,
        image: '/product/tee.png',
        description: 'Boxy heavyweight crewneck t-shirt in warm cocoa.',
        isBestSeller: true,
        categoryId: men.id
      },
      {
        title: 'Forest Crew Sweatshirt',
        slug: 'forest-crew-sweatshirt',
        price: 59.90,
        image: '/product/crew.png',
        description: 'Versatile mid-weight sweatshirt in deep forest green.',
        isBestSeller: false,
        categoryId: women.id
      },
      {
        title: 'Metro Puffer Jacket',
        slug: 'metro-puffer-jacket',
        price: 199.99,
        image: '/product/jacket.png',
        description: 'Insulated winter puffer jacket with storm hood.',
        isBestSeller: false,
        categoryId: men.id
      },
      {
        title: 'Everyday Ankle Socks (3-pack)',
        slug: 'everyday-ankle-socks',
        price: 14.90,
        image: '/product/socks.png',
        description: 'Cushioned cotton-blend socks with ribbed arch support.',
        isBestSeller: false,
        categoryId: accessories.id
      },
      {
        title: 'Paint Drop Crew',
        slug: 'paint-drop-crew',
        price: 79.90,
        image: '/product/sweatshirt.png',
        description: 'Relaxed black fleece sweatshirt with custom paint splatter details.',
        isBestSeller: false,
        categoryId: women.id
      },
      {
        title: 'City Wide-Leg Pants',
        slug: 'city-wide-leg-pants',
        price: 89.90,
        image: '/product/pants.png',
        description: 'Tailored wide-leg trousers in structured cotton twill.',
        isBestSeller: false,
        categoryId: women.id
      },
      {
        title: 'Charcoal Fleece Joggers',
        slug: 'charcoal-fleece-joggers',
        price: 59.90,
        image: '/product/joggers-01.png',
        description: 'Heavyweight charcoal joggers with elastic cuffs.',
        isBestSeller: false,
        categoryId: kids.id
      },
      {
        title: 'Ridge Knit Beanie',
        slug: 'ridge-knit-beanie',
        price: 24.90,
        image: '/product/beanie.png',
        description: 'Soft waffle-knit cuff beanie in heather grey.',
        isBestSeller: false,
        categoryId: accessories.id
      },
      {
        title: 'Sandstone Pullover Hoodie',
        slug: 'sandstone-pullover-hoodie',
        price: 64.90,
        image: '/product/hoodie-01.png',
        description: 'Warm neutral hoodie with tonal stitching.',
        isBestSeller: false,
        categoryId: women.id
      }
    ]
  })

  await prisma.post.createMany({
    data: [
      {
        title: 'How many degrees is the jacket suitable for?',
        slug: 'how-many-degrees-jacket-suitable',
        excerpt: 'JAN 12, 2025',
        content: 'Detailed thermal insulation guide for our winter outerwear collection.',
        image: '/images/img-blog-01.png'
      },
      {
        title: 'The new collection is now available. Check out the composition of clothes',
        slug: 'new-collection-available',
        excerpt: 'JAN 31, 2025',
        content: 'Explore the organic cotton blends and heavyweight fleece behind the new drop.',
        image: '/images/img-blog-02.jpg'
      },
      {
        title: "Valentine's Day promotions when do we start?",
        slug: 'valentines-day-promotions',
        excerpt: 'FEB 06, 2025',
        content: 'Everything you need to know about our upcoming seasonal offers and bundle deals.',
        image: '/images/img-blog-03.png'
      },
      {
        title: 'Rooftop Skate Club: Behind the Lookbook',
        slug: 'rooftop-skate-club-lookbook',
        excerpt: 'FEB 14, 2025',
        content: 'Shot on concrete rooftops with local skaters testing our latest layers.',
        image: '/images/img-blog-04.png'
      },
      {
        title: 'Caring for Heavyweight Fleece and Denim',
        slug: 'caring-for-fleece-and-denim',
        excerpt: 'FEB 20, 2025',
        content: 'Simple washing habits to keep your garments looking fresh season after season.',
        image: '/images/img-blog-05.png'
      }
    ]
  })

  console.log('✅ База обновлена точными названиями товаров и статей из макета!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
