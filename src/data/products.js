export const products = [
  // Necklaces
  {
    id: 1,
    title: "Jumelle",
    price: 35.60,
    category: "Necklaces",
    image: "https://i.pinimg.com/1200x/67/2f/e0/672fe0bce302280235d388f81d8c4e52.jpg",
    featured: true,
    description: "A mystical necklace with delicate details.",
    sizes: ["40cm", "45cm", "50cm"],
    stock: 5,
    details: {
      material: "925 Sterling Silver, Black Rhodium Plating",
      stones: "Black Zirconia",
      care: "Avoid contact with perfume. Clean with a soft cloth."
    }
  },

  {
    id: 6,
    title: "Onyx",
    price: 26.80,
    category: "Necklaces",
    image: "https://i.pinimg.com/736x/66/e1/c1/66e1c1a2ce66a12b98ca60c642ebc392.jpg",
    featured: false,
    description: "A simple everyday necklace that pairs with everything.",
    sizes: ["40cm", "45cm"],
    stock: 10,
    details: {
      material: "Gold-plated Stainless Steel",
      stones: "Stone-free",
      care: "Keep in a dry place."
    }
  },

  {
    id: 9,
    title: "Éclat",
    price: 28.90,
    category: "Necklaces",
    image: "https://i.pinimg.com/736x/8a/fc/5f/8afc5fb1790a16fed49db02f6f7302bd.jpg",
    featured: true,
    description: "An elegant black onyx necklace with a distinctive silver finish.",
    sizes: ["One Size"],
    stock: 7,
    details: {
      material: "925 Sterling Silver, Black Oxidized finish",
      stones: "Black Onyx",
      care: "Store carefully in a jewelry box."
    }
  },

  {
    id: 14,
    title: "Fleur",
    price: 33.40,
    category: "Necklaces",
    image: "https://i.pinimg.com/1200x/92/af/98/92af98fe4dbe0c16c405b286aa370be7.jpg",
    featured: true,
    description: "A leather choker with a decorative metal rose detail.",
    sizes: ["35cm", "40cm"],
    stock: 6,
    details: {
      material: "Genuine Leather, Brass",
      stones: "Stone-free",
      care: "Clean with leather conditioner."
    }
  },

  {
    id: 18,
    title: "Croix",
    price: 25.00,
    category: "Necklaces",
    image: "https://i.pinimg.com/1200x/0b/7f/71/0b7f71cddbb46b23cf2805237c24e01a.jpg",
    featured: false,
    description: "A bold gold-plated necklace with a statement design.",
    sizes: ["One Size"],
    stock: 9,
    details: {
      material: "Lightweight Alloy, Gold Plated",
      stones: "Stone-free",
      care: "Store in a box."
    }
  },

  {
    id: 22,
    title: "Lune",
    price: 38.90,
    category: "Necklaces",
    image: "https://i.pinimg.com/1200x/d5/fd/1f/d5fd1f88fd50c1d873d3439c5a6f417f.jpg",
    featured: true,
    description: "An elegant necklace designed to bring a refined and distinctive touch to your personal style.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Store separately and clean gently with a soft cloth."
    }
  },

  {
    id: 26,
    title: "Étoile",
    price: 34.50,
    category: "Necklaces",
    image: "https://i.pinimg.com/736x/69/14/8c/69148c49c76c0cc10b6146160ede159c.jpg",
    featured: false,
    description: "A sophisticated necklace that adds subtle character to both casual and evening outfits.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Avoid moisture and store in a dry place."
    }
  },

  {
    id: 30,
    title: "Minuit",
    price: 42.00,
    category: "Necklaces",
    image: "https://i.pinimg.com/1200x/d8/50/48/d85048b616c5f1c73e162558fbe35037.jpg",
    featured: true,
    description: "A captivating necklace created for expressive styling and memorable occasions.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Keep away from perfume and clean with a soft cloth."
    }
  },



  // Rings
  {
    id: 2,
    title: "Argent",
    price: 46.30,
    category: "Rings",
    image: "https://i.pinimg.com/1200x/69/e7/7e/69e77e1811db766ecdc7b2da439a280b.jpg",
    featured: false,
    description: "An elegant ring designed for an evening look.",
    sizes: ["16", "17", "18", "19"],
    stock: 8,
    details: {
      material: "Silver-plated alloy",
      stones: "Faceted glass",
      care: "Store in a dry place."
    }
  },

  {
    id: 10,
    title: "Doré",
    price: 26.80,
    category: "Rings",
    image: "https://i.pinimg.com/736x/f0/ce/ed/f0ceed45b2880925a6c54b073a9e08fd.jpg",
    featured: false,
    description: "A delicate ring for everyday wear.",
    sizes: ["15", "16", "17"],
    stock: 12,
    details: {
      material: "14K Gold Plating",
      stones: "Small diamond-like Zirconia",
      care: "Clean gently with a soft cloth."
    }
  },

  {
    id: 17,
    title: "Relief",
    price: 41.50,
    category: "Rings",
    image: "https://i.pinimg.com/736x/34/3b/24/343b2438ab8a0ec012c0a60b351f1006.jpg",
    featured: true,
    description: "A statement ring with a striking, voluminous design.",
    sizes: ["16", "17", "18"],
    stock: 2,
    details: {
      material: "925 Sterling Silver",
      stones: "Grey Pearl",
      care: "Clean gently with a soft cloth."
    }
  },

  {
    id: 23,
    title: "Trèfle",
    price: 22.50,
    category: "Rings",
    image: "https://i.pinimg.com/736x/83/20/3d/83203dcf9607f955ec9e5dd8e40a421f.jpg",
    featured: false,
    description: "A delicate crystal ring, perfect for stacking.",
    sizes: ["15", "16", "17", "18"],
    stock: 15,
    details: {
      material: "Silver Plated",
      stones: "Small Crystals",
      care: "Keep away from water."
    }
  },



  // Bracelets
  {
    id: 3,
    title: "Clou",
    price: 31.70,
    category: "Bracelets",
    image: "https://i.pinimg.com/1200x/69/a5/68/69a5684c1fcdf4a2cfb5a8eaebb370c7.jpg",
    featured: true,
    description: "A gothic-style bracelet with sharp, distinct lines.",
    sizes: ["S (16cm)", "M (18cm)", "L (20cm)"],
    stock: 3,
    details: {
      material: "Stainless Steel",
      stones: "Black Onyx charms",
      care: "Keep away from water."
    }
  },

  {
    id: 7,
    title: "Chevron",
    price: 31.70,
    category: "Bracelets",
    image: "https://i.pinimg.com/1200x/d3/03/00/d303008619bd0b60d9b3e8056599fee0.jpg",
    featured: false,
    description: "A delicate bracelet with dark accents.",
    sizes: ["17cm", "19cm"],
    stock: 6,
    details: {
      material: "Black Rhodium",
      stones: "Black Spinel",
      care: "Avoid contact with harsh chemicals."
    }
  },

  {
    id: 11,
    title: "Glace",
    price: 54.00,
    category: "Bracelets",
    image: "https://i.pinimg.com/736x/fd/0c/cb/fd0ccbecb8e27b3838c773b3e131ae06.jpg",
    featured: false,
    description: "A bold, chunky chain bracelet.",
    sizes: ["18cm", "20cm", "22cm"],
    stock: 4,
    details: {
      material: "Stainless Steel",
      stones: "Obsidian",
      care: "Avoid scratches."
    }
  },

  {
    id: 16,
    title: "Halo",
    price: 39.20,
    category: "Bracelets",
    image: "https://i.pinimg.com/736x/0f/cf/44/0fcf440f4337200cec1c588840414450.jpg",
    featured: true,
    description: "A vintage-inspired necklace featuring a crescent moon pendant.",
    sizes: ["45cm", "50cm"],
    stock: 3,
    details: {
      material: "Antique Gold Plating",
      stones: "Moonstone",
      care: "Wipe with a dry cloth."
    }
  },

  {
    id: 20,
    title: "Soleil",
    price: 48.90,
    category: "Bracelets",
    image: "https://i.pinimg.com/1200x/b2/1c/76/b21c768edc38944a5838e66e57803392.jpg",
    featured: true,
    description: "A wrap-around snake ring with an imitation emerald accent.",
    sizes: ["16", "17", "18"],
    stock: 2,
    details: {
      material: "925 Sterling Silver",
      stones: "Green Emerald (Imitation)",
      care: "Clean with a soft cloth."
    }
  },

  {
    id: 25,
    title: "Velours",
    price: 32.50,
    category: "Bracelets",
    image: "https://i.pinimg.com/736x/43/e7/a8/43e7a8960e4f637651f0b5260ae3e34f.jpg",
    featured: false,
    description: "An elegant bracelet that brings a subtle finishing touch to your everyday jewelry collection.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Clean gently with a soft cloth."
    }
  },

  {
    id: 28,
    title: "Noir",
    price: 37.90,
    category: "Bracelets",
    image: "https://i.pinimg.com/736x/fd/59/8c/fd598cf25116d9a1314227ba6bf2b52a.jpg",
    featured: true,
    description: "A statement bracelet designed to add a confident and modern accent to any look.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Avoid harsh chemicals and store separately."
    }
  },

  {
    id: 32,
    title: "Mystère",
    price: 35.60,
    category: "Bracelets",
    image: "https://i.pinimg.com/1200x/e4/8a/d1/e48ad1cbb42643a4480dfafa0a6d065d.jpg",
    featured: false,
    description: "A distinctive bracelet that combines timeless appeal with contemporary style.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Store in a dry jewelry box and wipe with a soft cloth."
    }
  },



  // Sets
  {
    id: 4,
    title: "Dentelle",
    price: 36.60,
    category: "Sets",
    image: "https://i.pinimg.com/736x/de/4c/31/de4c319bc6cadbad8f6efcc0617612fb.jpg",
    featured: true,
    description: "A complete jewelry set featuring a necklace and matching earrings.",
    sizes: ["One Size"],
    stock: 4,
    details: {
      material: "925 Sterling Silver",
      stones: "Pearls and Zirconia",
      care: "Store separately in a jewelry box."
    }
  },

  {
    id: 8,
    title: "Amour",
    price: 58.90,
    category: "Sets",
    image: "https://i.pinimg.com/736x/ca/82/3b/ca823b5ef8b879df881f3ccc1c29ff5b.jpg",
    featured: true,
    description: "An elegant jewelry set created to bring harmony and sophistication to special occasions.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Store each piece separately in a jewelry box."
    }
  },

  {
    id: 12,
    title: "Perle",
    price: 62.50,
    category: "Sets",
    image: "https://i.pinimg.com/736x/03/af/9f/03af9f44ac24fb3736fb7c3d72f468e0.jpg",
    featured: false,
    description: "A refined jewelry set designed to complete an effortlessly elegant look.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Avoid perfume and clean gently after wearing."
    }
  },

  {
    id: 15,
    title: "Céleste",
    price: 55.00,
    category: "Sets",
    image: "https://i.pinimg.com/1200x/5a/bd/84/5abd84ac52a6b23b4d28f69d9252214f.jpg",
    featured: true,
    description: "A sophisticated jewelry set designed for elegant styling and unforgettable moments.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Keep away from moisture and store carefully."
    }
  },

  {
    id: 19,
    title: "Charme",
    price: 48.90,
    category: "Sets",
    image: "https://i.pinimg.com/1200x/35/15/88/351588d222c570e10149f730240fc930.jpg",
    featured: false,
    description: "A charming jewelry set that brings a graceful finishing touch to everyday and occasion wear.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Clean with a soft cloth and store in a dry place."
    }
  },

  {
    id: 24,
    title: "Rêve",
    price: 69.00,
    category: "Sets",
    image: "https://i.pinimg.com/1200x/07/3a/a3/073aa399c6e6d909c40bdcd55da1a850.jpg",
    featured: true,
    description: "An expressive jewelry set designed to create a graceful and memorable appearance.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Store separately and avoid contact with harsh chemicals."
    }
  },

  {
    id: 27,
    title: "Élégance",
    price: 72.50,
    category: "Sets",
    image: "https://i.pinimg.com/1200x/e1/23/12/e12312cc1d16f94fc4885e23e9595fee.jpg",
    featured: true,
    description: "A refined jewelry set created for those who appreciate timeless style and sophisticated details.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Wipe gently with a soft cloth and store carefully."
    }
  },

  {
    id: 31,
    title: "Royale",
    price: 65.90,
    category: "Sets",
    image: "https://i.pinimg.com/736x/b7/00/e9/b700e9455fe1ff0c7697d313831a2572.jpg",
    featured: false,
    description: "A graceful jewelry set designed to add a distinctive and elegant touch to special occasions.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Avoid moisture and store in a jewelry box."
    }
  },



  // NEW EARRINGS

  // Earrings
  {
    id: 5,
    title: "Plume",
    price: 65.00,
    category: "Earrings",
    image: "https://i.pinimg.com/1200x/19/f9/82/19f9825b3f01e13681bd1e70dc04058e.jpg",
    featured: true,
    description: "Elegant grey pearl earrings with a timeless and refined aesthetic.",
    sizes: ["One Size"],
    stock: 1,
    details: {
      material: "925 Sterling Silver",
      stones: "Natural Grey Pearl",
      care: "Do not use chemical cleaners."
    }
  },

  {
    id: 13,
    title: "Rosée",
    price: 29.90,
    category: "Earrings",
    image: "https://i.pinimg.com/736x/d1/42/2c/d1422c62210b7969f4cc7bfa5986abe6.jpg",
    featured: true,
    description: "Elegant earrings designed to add a graceful and sophisticated touch to your look.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Store separately and clean gently with a soft cloth."
    }
  },

  {
    id: 21,
    title: "Mirage",
    price: 34.90,
    category: "Earrings",
    image: "https://i.pinimg.com/736x/7d/70/2f/7d702f40daf8edc6b1b63f352d49d359.jpg",
    featured: false,
    description: "Distinctive earrings that bring contemporary elegance to everyday and evening styling.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Avoid moisture and store in a dry jewelry box."
    }
  },

  {
    id: 29,
    title: "Opale",
    price: 39.90,
    category: "Earrings",
    image: "https://i.pinimg.com/1200x/b1/39/48/b1394831bc74fd51fd0c68350b8a1337.jpg",
    featured: true,
    description: "Refined statement earrings created to bring a memorable finishing touch to your jewelry collection.",
    sizes: ["One Size"],
    stock: 0,
    details: {
      material: "Not specified",
      stones: "Not specified",
      care: "Clean gently with a soft cloth and avoid harsh chemicals."
    }
  }
];
