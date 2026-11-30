import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";

export type CityDescription = readonly [string, string];

const normalize = (value: string) => value.trim().toLowerCase();

const BENGALURU_DESCRIPTION: CityDescription = [
  "Bengaluru, the Silicon Valley of India, has a real estate market driven by its thriving IT sector, global tech companies, startups and a young working population. Strong rental yields, a pleasant climate and a cosmopolitan lifestyle make it one of the most attractive cities for both end-users and investors. Lokesha helps you explore this market with verified listings, clear pricing and direct contact with owners, dealers and builders, so every step of your property journey stays simple and transparent.",
  "Discover verified apartments, villas, plots and commercial spaces in Whitefield, Sarjapur Road, Electronic City, Hebbal, Yelahanka and Devanahalli. Each listing includes builder profiles, amenities, project insights and neighbourhood details, so you can compare options with confidence. The expanding Namma Metro, the Peripheral Ring Road, new tech parks and the growth around the international airport are opening up fresh residential corridors, with localities on the city's eastern and northern edges seeing steady appreciation. Whether you want a ready-to-move home close to your office or an under-construction project with a flexible payment plan, smart filters help you shortlist the right property quickly.",
];

const CITY_DESCRIPTIONS: Record<string, CityDescription> = {
  ahmedabad: [
    "Looking to invest or settle in one of India's most progressive and fast-growing cities? Ahmedabad real estate is witnessing dynamic growth, and Lokesha is here to guide you through every step of your property journey. As Gujarat's commercial and cultural capital and India's first UNESCO World Heritage City, Ahmedabad offers the perfect blend of lifestyle, infrastructure and long-term investment potential, with a strong base of local businesses, educational institutions and a rapidly growing professional population.",
    "We bring you a wide array of verified property listings in Ahmedabad, from luxury apartments in Satellite and affordable flats in Gota to high-visibility commercial spaces along SG Highway. Each listing includes builder profiles, amenities, project insights, pricing trends and neighbourhood overviews, giving you the information you need to make confident decisions. The expanding metro network, improved roads, the riverfront and the proximity to GIFT City add to the investment appeal, with localities such as Bopal, Thaltej, Ambli, Shela and Prahlad Nagar seeing impressive appreciation. Whether you are a first-time homebuyer, an investor seeking steady returns or someone looking for a well-located rental, our platform simplifies the entire process with reliability and transparency.",
  ],
  mumbai: [
    "Mumbai is India's financial capital and one of the most sought-after real estate markets in the country. From sea-facing apartments and heritage addresses to compact homes near business districts, the city offers a property for every budget and lifestyle, backed by strong rental demand, a deep pool of working professionals and steady long-term appreciation. Lokesha brings verified listings, transparent pricing and direct seller contact together so that you can explore this fast-moving market with confidence.",
    "Explore apartments, penthouses, offices and retail spaces across South Mumbai, Bandra, Andheri, Powai, Thane, Navi Mumbai and Mira Road, along with builder profiles, amenities and neighbourhood insights for each listing. Major infrastructure such as the expanding Metro lines, the Coastal Road, the Mumbai Trans Harbour Link and the upcoming Navi Mumbai airport is connecting the suburbs faster, opening up new corridors for homebuyers and investors who want better value without moving far from the city's core. Redevelopment projects and new launches by established builders add even more choice for those looking to buy, sell or rent.",
  ],
  delhi: [
    "Delhi is the heart of the National Capital Region and a property market with consistent demand from families, professionals and investors. Well-planned colonies, green neighbourhoods, reputed schools and hospitals, and strong connectivity make it a dependable choice for living as well as long-term investment. Lokesha helps you navigate this market with verified listings, clear pricing and direct contact with sellers, so you can shortlist the right home without unnecessary back and forth.",
    "Browse independent floors, apartments, builder floors and commercial spaces across South Delhi, Dwarka, Rohini, Janakpuri, Vasant Kunj and Mayur Vihar, with builder profiles, amenities and neighbourhood details on every listing. The growing Metro network, the expressways and the neighbouring hubs of Noida, Gurugram and Ghaziabad keep the city well connected, while redevelopment and new housing schemes continue to improve the quality of living. Whether you are a first-time buyer, an investor looking for rental income or a tenant searching for a well-located home, smart filters make it easy to compare options in every price range.",
  ],
  bangalore: BENGALURU_DESCRIPTION,
  bengaluru: BENGALURU_DESCRIPTION,
  pune: [
    "Pune combines a strong education and IT ecosystem with a pleasant lifestyle, making it one of the most balanced property markets in western India. Steady job growth, a large student and professional population, and a mix of established neighbourhoods and new townships keep demand for homes and rentals high. Lokesha brings verified listings, transparent pricing and direct seller contact together so you can explore the local market with confidence.",
    "Explore apartments, villas, plots and commercial spaces in Hinjewadi, Baner, Wakad, Kharadi, Hadapsar and Pimple Saudagar, with builder profiles, amenities and neighbourhood overviews on every listing. The Pune Metro, the proposed Ring Road, the growing business corridors and the upcoming airport expansion are improving connectivity across the city and its suburbs. Buyers get a wide choice from affordable flats to premium residences, and investors benefit from steady rental demand around the major IT parks, universities and industrial belts.",
  ],
  hyderabad: [
    "Hyderabad has become a leading destination for IT, pharma and biotech businesses, and its property market has grown along with it. Planned townships, modern infrastructure, a rich culture and relatively affordable prices compared to other metros attract both first-time buyers and seasoned investors. Lokesha helps you explore the city with verified listings, clear pricing and direct contact with owners, dealers and builders.",
    "Find apartments, gated communities, villas, plots and offices in Gachibowli, Kondapur, Kukatpally, the Financial District, Narsingi and Miyapur, each with builder profiles, amenities and neighbourhood details. The Metro, the Outer Ring Road, the airport connectivity and continuous commercial development make these localities well connected, with strong potential for rental income and capital growth. Whether you are looking for a ready-to-move home near your workplace or an upcoming project in a fast-developing corridor, smart filters help you shortlist the right property quickly.",
  ],
  chennai: [
    "Chennai is a major industrial, automobile and IT hub on the southern coast, with a stable and end-user driven property market. Good social infrastructure, reputed schools and hospitals, and a strong sense of community make it a favourite for families looking to settle. Lokesha brings verified listings, transparent pricing and direct seller contact together so that you can explore the city's real estate with confidence.",
    "Browse apartments, villas, plots and commercial spaces in OMR, Velachery, Porur, Anna Nagar, Tambaram and Sholinganallur, along with builder profiles, amenities and neighbourhood insights for each listing. Metro expansion, the Peripheral Ring Road and improved road links are opening up fresh residential corridors, while the IT parks along the Old Mahabalipuram Road and the manufacturing belts around the city keep rental demand steady. Buyers and investors can find dependable options across budgets, from compact homes to premium residences.",
  ],
  surat: [
    "Surat is one of the fastest-growing cities in India, known for its diamond and textile industries, a rapidly improving skyline and one of the cleanest urban environments in the country. Strong local business activity and a growing population create steady demand for both residential and commercial properties. Lokesha guides you through every step of your property journey with verified listings, clear pricing and direct contact with sellers.",
    "Explore apartments, villas, plots, shops and offices in Vesu, Adajan, Pal, Althan, Dumas Road and Piplod, with builder profiles, amenities and neighbourhood overviews on every listing. Planned town planning schemes, the upcoming Metro, the Diamond Bourse and the growing commercial districts make Surat an appealing city for homebuyers and investors looking for value and growth. Whether you want a ready-to-move home or an under-construction project with attractive pricing, smart filters help you find the right property faster.",
  ],
  vadodara: [
    "Vadodara is a cultural and industrial city of Gujarat with a calm lifestyle, good schools, wide roads and a steadily growing property market. Affordable pricing compared to larger metros, along with a strong industrial and educational base, makes it popular among families, working professionals and first-time buyers. Lokesha brings verified listings, transparent pricing and direct seller contact together to simplify your search.",
    "Find apartments, bungalows, plots and commercial spaces in Alkapuri, Gotri, Vasna, Akota, Manjalpur and Harni, with builder profiles, amenities and neighbourhood details on each listing. The strong presence of industries, the growth of retail and office spaces and improving connectivity with Ahmedabad and Mumbai continue to raise the city's appeal for living and investment. Smart filters let you compare ready-to-move homes and new projects across budgets so you can decide with confidence.",
  ],
  rajkot: [
    "Rajkot is a thriving business centre of Saurashtra, known for its engineering, manufacturing and jewellery industries. A growing economy, an enterprising local population and strong end-user demand have made its real estate market stable and rewarding. Lokesha helps you explore the city with verified listings, clear pricing and direct contact with owners, dealers and builders.",
    "Browse apartments, bungalows, plots and commercial spaces along 150 Feet Ring Road, Kalawad Road, Mavdi, University Road and Gondal Road, each with builder profiles, amenities and neighbourhood overviews. New residential schemes, wider roads, the nearby international airport and growing educational and healthcare facilities are making these localities attractive for both end-users and investors. Whether you are buying your first home or looking for a commercial space to grow your business, smart filters help you shortlist the right property quickly.",
  ],
  gandhinagar: [
    "Gandhinagar is Gujarat's planned capital, known for its green layout, wide roads, organised sectors and peaceful surroundings. Its proximity to Ahmedabad and GIFT City, together with a strong presence of government and educational institutions, makes it a great choice for families and working professionals. Lokesha brings verified listings, transparent pricing and direct seller contact together for a smooth property journey.",
    "Explore apartments, bungalows, plots and commercial spaces in Sargasan, Kudasan, Raysan, Infocity, Sector 21 and Sector 7, with builder profiles, amenities and neighbourhood details on every listing. The Metro link to Ahmedabad, quality civic infrastructure, the growth of GIFT City and good connectivity along the Sardar Patel Ring Road keep demand steady for residential homes and plots. Buyers and investors can compare ready-to-move homes and upcoming projects across budgets with the help of smart filters.",
  ],
};

function buildFallbackDescription(cityLabel: string): CityDescription {
  return [
    `Looking to buy, sell or rent a property in ${cityLabel}? Lokesha brings verified listings, transparent pricing and direct seller contact together, so you can explore the local market with confidence and take every step of your property journey with ease. From affordable flats and spacious family homes to plots and commercial spaces, ${cityLabel} offers a growing range of options for every budget, backed by improving infrastructure and rising demand from homebuyers and investors alike.`,
    `Browse apartments, villas, plots and commercial spaces in ${cityLabel}, along with builder profiles, amenities, project insights and neighbourhood details for every listing. Whether you are a first-time homebuyer, an investor seeking steady returns or someone searching for a well-located rental, smart filters help you narrow down by budget, locality, property type and possession status. Compare ready-to-move homes with under-construction projects, contact sellers directly and shortlist the right property quickly, all in one place.`,
  ];
}

export function getSnapshotTitle(city: string) {
  return `${city === ALL_INDIA_LABEL ? "India" : city} Property Snapshot`;
}

export function getCityDescription(city: string): CityDescription {
  if (city === ALL_INDIA_LABEL) return buildFallbackDescription("India");
  return CITY_DESCRIPTIONS[normalize(city)] ?? buildFallbackDescription(city);
}
