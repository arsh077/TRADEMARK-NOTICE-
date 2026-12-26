export interface NiceClassInfo {
  number: number;
  category: 'Goods' | 'Services';
  shortTitle: string;
  description: string;
}

export const NICE_CLASSES: NiceClassInfo[] = [
  { number: 1, category: 'Goods', shortTitle: 'Chemicals', description: 'Chemicals for industry, science, photography, agriculture, and fertilizers' },
  { number: 2, category: 'Goods', shortTitle: 'Paints', description: 'Paints, varnishes, lacquers, preservatives against rust, and colorants' },
  { number: 3, category: 'Goods', shortTitle: 'Cosmetics & Cleaning', description: 'Non-medicated cosmetics, toiletries, perfumes, soaps, and cleaning preparations' },
  { number: 4, category: 'Goods', shortTitle: 'Lubricants & Fuels', description: 'Industrial oils, greases, lubricants, fuels, illuminants, and candles' },
  { number: 5, category: 'Goods', shortTitle: 'Pharmaceuticals', description: 'Pharmaceuticals, medical preparations, sanitary products, and dietary supplements' },
  { number: 6, category: 'Goods', shortTitle: 'Common Metals', description: 'Common metals, alloys, ores, metal building materials, and hardware' },
  { number: 7, category: 'Goods', shortTitle: 'Machines & Motors', description: 'Machines, machine tools, power-operated tools, motors, and engines' },
  { number: 8, category: 'Goods', shortTitle: 'Hand Tools', description: 'Hand-operated tools and implements, cutlery, razors, and side arms' },
  { number: 9, category: 'Goods', shortTitle: 'Electronics & Software', description: 'Scientific, electrical, optical apparatus, computers, and downloadable software' },
  { number: 10, category: 'Goods', shortTitle: 'Medical Apparatus', description: 'Surgical, medical, dental, and veterinary instruments and apparatus' },
  { number: 11, category: 'Goods', shortTitle: 'Appliances & Lighting', description: 'Apparatus for lighting, heating, cooling, cooking, drying, and water supply' },
  { number: 12, category: 'Goods', shortTitle: 'Vehicles', description: 'Vehicles and apparatus for locomotion by land, air, or water' },
  { number: 13, category: 'Goods', shortTitle: 'Firearms', description: 'Firearms, ammunition, projectiles, explosives, and fireworks' },
  { number: 14, category: 'Goods', shortTitle: 'Jewelry & Watches', description: 'Precious metals, jewelry, precious stones, and horological instruments' },
  { number: 15, category: 'Goods', shortTitle: 'Musical Instruments', description: 'Musical instruments, music stands, and conductors’ batons' },
  { number: 16, category: 'Goods', shortTitle: 'Paper & Stationery', description: 'Paper, cardboard, printed matter, bookbinding material, and office stationery' },
  { number: 17, category: 'Goods', shortTitle: 'Rubber & Plastics', description: 'Unprocessed and semi-processed rubber, plastics, packing, and insulating materials' },
  { number: 18, category: 'Goods', shortTitle: 'Leather Goods & Bags', description: 'Leather, imitations of leather, luggage, carrying bags, and umbrellas' },
  { number: 19, category: 'Goods', shortTitle: 'Building Materials', description: 'Non-metallic building and construction materials, rigid pipes, and asphalt' },
  { number: 20, category: 'Goods', shortTitle: 'Furniture', description: 'Furniture, mirrors, picture frames, and containers not of metal' },
  { number: 21, category: 'Goods', shortTitle: 'Household Utensils', description: 'Household or kitchen utensils, cookware, glassware, porcelain, and brushes' },
  { number: 22, category: 'Goods', shortTitle: 'Ropes & Textiles (Raw)', description: 'Ropes, string, nets, tents, awnings, tarpaulins, sacks, and raw textile fibers' },
  { number: 23, category: 'Goods', shortTitle: 'Yarns & Threads', description: 'Yarns and threads for textile use' },
  { number: 24, category: 'Goods', shortTitle: 'Textiles & Fabrics', description: 'Textiles, household linen, bedsheets, and curtains of textile or plastic' },
  { number: 25, category: 'Goods', shortTitle: 'Clothing & Footwear', description: 'Clothing, footwear, and headwear' },
  { number: 26, category: 'Goods', shortTitle: 'Haberdashery & Lace', description: 'Lace, embroidery, ribbons, buttons, pins, needles, and artificial flowers' },
  { number: 27, category: 'Goods', shortTitle: 'Carpets & Mats', description: 'Carpets, rugs, mats, linoleum, floor coverings, and wall hangings' },
  { number: 28, category: 'Goods', shortTitle: 'Games & Toys', description: 'Games, toys, playthings, video game apparatus, and sporting articles' },
  { number: 29, category: 'Goods', shortTitle: 'Processed Foods', description: 'Meat, fish, poultry, preserved fruits and vegetables, dairy products, and edible oils' },
  { number: 30, category: 'Goods', shortTitle: 'Staple Foods & Bakery', description: 'Coffee, tea, rice, flour, bread, pastries, confectionery, spices, and sauces' },
  { number: 31, category: 'Goods', shortTitle: 'Agricultural Products', description: 'Raw agricultural products, fresh fruits and vegetables, seeds, live plants, and pet food' },
  { number: 32, category: 'Goods', shortTitle: 'Beverages & Beers', description: 'Beers, non-alcoholic beverages, mineral waters, fruit drinks, and syrups' },
  { number: 33, category: 'Goods', shortTitle: 'Alcoholic Beverages', description: 'Alcoholic beverages (except beers) and alcoholic preparations for beverages' },
  { number: 34, category: 'Goods', shortTitle: 'Tobacco & Smokers’ Goods', description: 'Tobacco, tobacco substitutes, cigarettes, e-cigarettes, and matches' },
  { number: 35, category: 'Services', shortTitle: 'Advertising & Retail', description: 'Advertising, business management, online retail, e-commerce, and office functions' },
  { number: 36, category: 'Services', shortTitle: 'Finance & Real Estate', description: 'Insurance, financial and monetary affairs, banking, and real estate services' },
  { number: 37, category: 'Services', shortTitle: 'Construction & Repair', description: 'Building construction, repair, maintenance, and installation services' },
  { number: 38, category: 'Services', shortTitle: 'Telecommunications', description: 'Telecommunications, broadcasting, and digital communication services' },
  { number: 39, category: 'Services', shortTitle: 'Transport & Storage', description: 'Transport, packaging, delivery, warehousing, and travel arrangement' },
  { number: 40, category: 'Services', shortTitle: 'Material Treatment', description: 'Treatment of materials, custom manufacturing, printing, and recycling' },
  { number: 41, category: 'Services', shortTitle: 'Education & Entertainment', description: 'Education, training, entertainment, sporting, and cultural activities' },
  { number: 42, category: 'Services', shortTitle: 'IT & Scientific Services', description: 'Software development, SaaS, IT consulting, design, and scientific research' },
  { number: 43, category: 'Services', shortTitle: 'Food & Hospitality', description: 'Restaurants, cafés, catering services, and temporary accommodation' },
  { number: 44, category: 'Services', shortTitle: 'Medical & Beauty Care', description: 'Medical services, veterinary care, hygiene, agriculture, and beauty salons' },
  { number: 45, category: 'Services', shortTitle: 'Legal & Security Services', description: 'Legal services, security services, personal and social services' },
];

export function getNiceClassInfo(classNumber: number | null): NiceClassInfo | null {
  if (classNumber === null || !Number.isInteger(classNumber)) {
    return null;
  }
  return NICE_CLASSES.find((item) => item.number === classNumber) ?? null;
}
