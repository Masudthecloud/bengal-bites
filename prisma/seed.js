const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Clear existing items
  await prisma.item.deleteMany();

  // Pitha, Roti & Piaju
  await prisma.item.createMany({
    data: [
      { name: 'Dry Chitoi Pitha', price: 1, minOrder: 30, category: 'Pitha, Roti & Piaju' },
      { name: 'Dudh Chitoi Pitha', price: 2, minOrder: 20, category: 'Pitha, Roti & Piaju' },
      { name: 'Vapa Pitha', price: 2, minOrder: 30, category: 'Pitha, Roti & Piaju' },
      { name: 'Regular Roti', price: 1, minOrder: 30, category: 'Pitha, Roti & Piaju' },
      { name: 'Chita Roti', price: 1, minOrder: 30, category: 'Pitha, Roti & Piaju' },
      { name: 'Piaju', price: 1, minOrder: 30, category: 'Pitha, Roti & Piaju' },
    ],
  });

  // Main Dishes
  await prisma.item.createMany({
    data: [
      { name: 'Chicken Biriyani (Half Tray)', price: 80, minOrder: 1, category: 'Main Dishes' },
      { name: 'Chicken Biriyani (Full Tray)', price: 130, minOrder: 1, category: 'Main Dishes' },
      { name: 'Beef Biriyani (Half Tray)', price: 90, minOrder: 1, category: 'Main Dishes' },
      { name: 'Beef Biriyani (Full Tray)', price: 160, minOrder: 1, category: 'Main Dishes' },
      { name: 'Chicken Curry (Half Tray)', price: 70, minOrder: 1, category: 'Main Dishes' },
      { name: 'Chicken Curry (Full Tray)', price: 120, minOrder: 1, category: 'Main Dishes' },
      { name: 'Beef Curry (Half Tray)', price: 80, minOrder: 1, category: 'Main Dishes' },
      { name: 'Beef Curry (Full Tray)', price: 140, minOrder: 1, category: 'Main Dishes' },
    ],
  });
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
