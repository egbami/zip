export interface Product {
  id: string
  name: string
  imageUrl: string
  description: string
  price: string
}

export interface Stand {
  id: string
  name: string
  imageUrl: string
  description: string
  entrepreneurInfo: string
  products: Product[]
}

export const DUMMY_STANDS: Stand[] = [
  {
    id: "stand-1",
    name: "Boulangerie du Coin",
    imageUrl: "/stand-1.png",
    description: "Découvrez nos pains artisanaux et viennoiseries fraîches, préparés avec passion chaque matin.",
    entrepreneurInfo:
      "Marie Dubois, boulangère passionnée, perpétue les recettes traditionnelles de sa grand-mère pour vous offrir des produits de qualité.",
    products: [
      {
        id: "p1",
        name: "Baguette Tradition",
        imageUrl: "/product-1.png",
        description: "Notre baguette croustillante et moelleuse, idéale pour accompagner tous vos repas.",
        price: "€1.20",
      },
      {
        id: "p2",
        name: "Croissant Pur Beurre",
        imageUrl: "/product-2.png",
        description: "Le classique des petits déjeuners, feuilleté et doré à souhait.",
        price: "€1.50",
      },
      {
        id: "p3",
        name: "Pain au Chocolat",
        imageUrl: "/product-1.png",
        description: "Viennoiserie gourmande avec deux barres de chocolat noir.",
        price: "€1.80",
      },
      {
        id: "p4",
        name: "Tarte aux Pommes",
        imageUrl: "/product-2.png",
        description: "Une tarte généreuse aux pommes fondantes et une pâte croustillante.",
        price: "€4.50",
      },
    ],
  },
  {
    id: "stand-2",
    name: "Créations d'Art",
    imageUrl: "/stand-2.png",
    description:
      "Des objets d'artisanat uniques et faits main, parfaits pour un cadeau original ou pour décorer votre intérieur.",
    entrepreneurInfo:
      "Lucas Moreau, artiste et artisan, crée des pièces inspirées par la nature et les cultures du monde, en utilisant des matériaux durables.",
    products: [
      {
        id: "p5",
        name: "Collier en Bois Sculpté",
        imageUrl: "/product-3.png",
        description: "Un collier élégant et léger, sculpté à la main dans du bois précieux.",
        price: "€35.00",
      },
      {
        id: "p6",
        name: "Boucles d'Oreilles Céramique",
        imageUrl: "/product-4.png",
        description: "Des boucles d'oreilles uniques en céramique émaillée, aux couleurs vives.",
        price: "€25.00",
      },
      {
        id: "p7",
        name: "Petite Sculpture Abstraite",
        imageUrl: "/product-3.png",
        description: "Une œuvre d'art miniature pour apporter une touche d'originalité à votre espace.",
        price: "€60.00",
      },
    ],
  },
  {
    id: "stand-3",
    name: "Jus & Smoothies Frais",
    imageUrl: "/stand-3.png",
    description: "Des boissons saines et rafraîchissantes, préparées à la minute avec des fruits et légumes de saison.",
    entrepreneurInfo:
      "Sophie Dupont, passionnée de bien-être et de nutrition, vous propose des recettes originales pour faire le plein de vitamines.",
    products: [
      {
        id: "p8",
        name: "Jus Vert Détox",
        imageUrl: "/product-4.png",
        description: "Un mélange revitalisant d'épinards, concombre, pomme et gingembre.",
        price: "€5.00",
      },
      {
        id: "p9",
        name: "Smoothie Tropical",
        imageUrl: "/product-1.png",
        description: "Mangue, ananas, banane et lait de coco pour une évasion exotique.",
        price: "€5.50",
      },
    ],
  },
  {
    id: "stand-4",
    name: "Mode Éthique",
    imageUrl: "/stand-4.png",
    description:
      "Découvrez notre collection de vêtements et accessoires éthiques, conçus dans le respect de l'environnement et des travailleurs.",
    entrepreneurInfo:
      "Clara Lefevre, styliste engagée, crée des pièces intemporelles et durables, fabriquées à partir de matériaux recyclés et biologiques.",
    products: [
      {
        id: "p10",
        name: "Sac en Coton Bio",
        imageUrl: "/product-2.png",
        description: "Un sac fourre-tout pratique et écologique, idéal pour le quotidien.",
        price: "€45.00",
      },
      {
        id: "p11",
        name: "T-shirt en Lin",
        imageUrl: "/product-3.png",
        description: "Un t-shirt léger et respirant, parfait pour l'été.",
        price: "€30.00",
      },
    ],
  },
]
