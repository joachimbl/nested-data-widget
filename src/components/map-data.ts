export type PlaceCategory = {
  id: string;
  name: string;
  emoji: string;
  color: string;
};

export type Place = {
  id: string;
  name: string;
  categoryId: string;
  address: string;
  lat: number;
  lng: number;
  rating: number;
  reviewCount: number;
  note: string;
  hours: string;
};

export const CATEGORIES: PlaceCategory[] = [
  { id: "food", name: "Restaurants", emoji: "🍴", color: "#ef4444" },
  { id: "cafe", name: "Cafés", emoji: "☕", color: "#a16207" },
  { id: "pharmacy", name: "Pharmacies", emoji: "💊", color: "#10b981" },
  { id: "parking", name: "Parking", emoji: "🅿️", color: "#3b82f6" },
  { id: "shop", name: "Shops", emoji: "🛍️", color: "#a855f7" },
];

// Around Nyhavn, Copenhagen
export const PLACES: Place[] = [
  {
    id: "p1",
    name: "Nyhavn 17",
    categoryId: "food",
    address: "Nyhavn 17, 1051 København",
    lat: 55.6802,
    lng: 12.5907,
    rating: 4.3,
    reviewCount: 2841,
    note: "Classic Danish tavern at the harbour. Smørrebrød and frikadeller.",
    hours: "11:00 – 23:00",
  },
  {
    id: "p2",
    name: "Cap Horn",
    categoryId: "food",
    address: "Nyhavn 21, 1051 København",
    lat: 55.6803,
    lng: 12.591,
    rating: 4.2,
    reviewCount: 1502,
    note: "Organic Nordic kitchen with terrace seating.",
    hours: "09:00 – 00:00",
  },
  {
    id: "p3",
    name: "Rebel",
    categoryId: "food",
    address: "Store Kongensgade 52, 1264 København",
    lat: 55.6831,
    lng: 12.5882,
    rating: 4.6,
    reviewCount: 873,
    note: "Small plates, big wine list. Book ahead.",
    hours: "17:30 – 22:30",
  },
  {
    id: "p4",
    name: "Sticks'n'Sushi",
    categoryId: "food",
    address: "Gothersgade 21, 1123 København",
    lat: 55.6809,
    lng: 12.5854,
    rating: 4.4,
    reviewCount: 1310,
    note: "Reliable yakitori and sushi chain. Quick lunch.",
    hours: "11:30 – 22:00",
  },
  {
    id: "p5",
    name: "Coffee Collective",
    categoryId: "cafe",
    address: "Bredgade 26, 1260 København",
    lat: 55.6829,
    lng: 12.5896,
    rating: 4.7,
    reviewCount: 932,
    note: "Direct-trade roasters. Excellent filter coffee.",
    hours: "07:30 – 18:00",
  },
  {
    id: "p6",
    name: "Original Coffee",
    categoryId: "cafe",
    address: "Bremerholm 1, 1069 København",
    lat: 55.6791,
    lng: 12.5862,
    rating: 4.5,
    reviewCount: 612,
    note: "Cozy spot with pastries from Hart Bageri.",
    hours: "07:00 – 19:00",
  },
  {
    id: "p7",
    name: "Café Sonja",
    categoryId: "cafe",
    address: "Sankt Annæ Plads 4, 1250 København",
    lat: 55.6815,
    lng: 12.5921,
    rating: 4.2,
    reviewCount: 188,
    note: "Tucked-away neighborhood café.",
    hours: "08:00 – 17:00",
  },
  {
    id: "p8",
    name: "Apoteket Svanen",
    categoryId: "pharmacy",
    address: "Store Kongensgade 35, 1264 København",
    lat: 55.6822,
    lng: 12.5889,
    rating: 4.0,
    reviewCount: 92,
    note: "Open late on weekdays.",
    hours: "08:00 – 20:00",
  },
  {
    id: "p9",
    name: "Steno Apotek",
    categoryId: "pharmacy",
    address: "Vesterbrogade 6C, 1620 København",
    lat: 55.6797,
    lng: 12.5832,
    rating: 4.3,
    reviewCount: 451,
    note: "24-hour pharmacy near Hovedbanegården.",
    hours: "Open 24 hours",
  },
  {
    id: "p10",
    name: "Q-Park Kongens Nytorv",
    categoryId: "parking",
    address: "Kongens Nytorv 19, 1050 København",
    lat: 55.6797,
    lng: 12.5868,
    rating: 3.8,
    reviewCount: 220,
    note: "Underground garage. €4/hour.",
    hours: "Open 24 hours",
  },
  {
    id: "p11",
    name: "APCOA Magasin",
    categoryId: "parking",
    address: "Bremerholm 1, 1069 København",
    lat: 55.6788,
    lng: 12.5855,
    rating: 3.6,
    reviewCount: 311,
    note: "Connected to Magasin du Nord.",
    hours: "07:00 – 01:00",
  },
  {
    id: "p12",
    name: "Magasin du Nord",
    categoryId: "shop",
    address: "Kongens Nytorv 13, 1095 København",
    lat: 55.6792,
    lng: 12.5859,
    rating: 4.3,
    reviewCount: 5240,
    note: "Iconic department store. Food hall in the basement.",
    hours: "10:00 – 20:00",
  },
  {
    id: "p13",
    name: "Illum",
    categoryId: "shop",
    address: "Østergade 52, 1100 København",
    lat: 55.6798,
    lng: 12.5817,
    rating: 4.2,
    reviewCount: 3120,
    note: "Premium fashion and beauty over six floors.",
    hours: "10:00 – 20:00",
  },
  {
    id: "p14",
    name: "Hay House",
    categoryId: "shop",
    address: "Østergade 61, 1100 København",
    lat: 55.6795,
    lng: 12.5811,
    rating: 4.6,
    reviewCount: 821,
    note: "Danish design flagship — homeware and furniture.",
    hours: "10:00 – 18:00",
  },
  {
    id: "p15",
    name: "Tiger of Copenhagen",
    categoryId: "shop",
    address: "Frederiksberggade 21, 1459 København",
    lat: 55.6776,
    lng: 12.5742,
    rating: 4.1,
    reviewCount: 612,
    note: "Cheap and cheerful Danish design.",
    hours: "10:00 – 19:00",
  },
];

export const CATEGORY_BY_ID = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c] as const),
) as Record<string, PlaceCategory>;
