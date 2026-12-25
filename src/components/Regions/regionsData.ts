export const regionsCopy = {
  title: 'Choose where your desktop runs',
  description: 'A closer region feels faster, and each region has its own price. Pick the one that suits you.',
  closest: 'Closest to you',
  lowest: 'Lowest price',
  useClosest: 'Go to the closest region',
  size: 'Desktop size',
  delay: 'Estimated delay',
  price: 'Example price',
  action: 'Get Early Access',
  listHeading: 'All regions',
  note: 'Shellter is still in development. This list uses AWS regions as an example, and prices are examples too, so both can change before launch. Delay is estimated from distance, not measured.',
}

/** `bounds` is west, north, east, south: the part of the map each filter zooms to. */
export const areas = [
  { id: 'americas', label: 'Americas', bounds: [-135, 58, -28, -38] },
  { id: 'europe', label: 'Europe', bounds: [-16, 63, 32, 35] },
  { id: 'middle-east-africa', label: 'Middle East and Africa', bounds: [-20, 39, 68, -37] },
  { id: 'asia-pacific', label: 'Asia Pacific', bounds: [64, 48, 180, -46] },
] as const

export type AreaId = (typeof areas)[number]['id']

export interface Region {
  /** AWS region code. */
  id: string
  city: string
  country: string
  area: AreaId
  lat: number
  lng: number
  /** Example price level; 1 is the cheapest region. */
  rate: number
}

/** Example dollars per CPU per hour in the cheapest region. */
export const baseRate = 0.05

export const regions: readonly Region[] = [
  { id: 'us-east-1', city: 'N. Virginia', country: 'United States', area: 'americas', lat: 38.9, lng: -77.4, rate: 1 },
  { id: 'us-east-2', city: 'Ohio', country: 'United States', area: 'americas', lat: 40, lng: -83, rate: 1 },
  { id: 'us-west-1', city: 'N. California', country: 'United States', area: 'americas', lat: 37.4, lng: -121.9, rate: 1.17 },
  { id: 'us-west-2', city: 'Oregon', country: 'United States', area: 'americas', lat: 45.8, lng: -119.7, rate: 1 },
  { id: 'ca-central-1', city: 'Montreal', country: 'Canada', area: 'americas', lat: 45.5, lng: -73.6, rate: 1.11 },
  { id: 'ca-west-1', city: 'Calgary', country: 'Canada', area: 'americas', lat: 51, lng: -114.1, rate: 1.11 },
  { id: 'mx-central-1', city: 'Querétaro', country: 'Mexico', area: 'americas', lat: 20.6, lng: -100.4, rate: 1.05 },
  { id: 'sa-east-1', city: 'São Paulo', country: 'Brazil', area: 'americas', lat: -23.5, lng: -46.6, rate: 1.59 },
  { id: 'eu-west-1', city: 'Dublin', country: 'Ireland', area: 'europe', lat: 53.3, lng: -6.3, rate: 1.11 },
  { id: 'eu-west-2', city: 'London', country: 'United Kingdom', area: 'europe', lat: 51.5, lng: -0.1, rate: 1.16 },
  { id: 'eu-west-3', city: 'Paris', country: 'France', area: 'europe', lat: 48.9, lng: 2.4, rate: 1.17 },
  { id: 'eu-central-1', city: 'Frankfurt', country: 'Germany', area: 'europe', lat: 50.1, lng: 8.7, rate: 1.2 },
  { id: 'eu-central-2', city: 'Zurich', country: 'Switzerland', area: 'europe', lat: 47.4, lng: 8.5, rate: 1.32 },
  { id: 'eu-north-1', city: 'Stockholm', country: 'Sweden', area: 'europe', lat: 59.3, lng: 18.1, rate: 1.06 },
  { id: 'eu-south-1', city: 'Milan', country: 'Italy', area: 'europe', lat: 45.5, lng: 9.2, rate: 1.17 },
  { id: 'eu-south-2', city: 'Zaragoza', country: 'Spain', area: 'europe', lat: 41.6, lng: -0.9, rate: 1.11 },
  { id: 'il-central-1', city: 'Tel Aviv', country: 'Israel', area: 'middle-east-africa', lat: 32.1, lng: 34.8, rate: 1.17 },
  { id: 'me-south-1', city: 'Manama', country: 'Bahrain', area: 'middle-east-africa', lat: 26.2, lng: 50.6, rate: 1.22 },
  { id: 'me-central-1', city: 'Dubai', country: 'United Arab Emirates', area: 'middle-east-africa', lat: 25.2, lng: 55.3, rate: 1.22 },
  { id: 'af-south-1', city: 'Cape Town', country: 'South Africa', area: 'middle-east-africa', lat: -33.9, lng: 18.4, rate: 1.32 },
  { id: 'ap-south-1', city: 'Mumbai', country: 'India', area: 'asia-pacific', lat: 19.1, lng: 72.9, rate: 1.05 },
  { id: 'ap-south-2', city: 'Hyderabad', country: 'India', area: 'asia-pacific', lat: 17.4, lng: 78.5, rate: 1.05 },
  { id: 'ap-southeast-1', city: 'Singapore', country: 'Singapore', area: 'asia-pacific', lat: 1.4, lng: 103.8, rate: 1.25 },
  { id: 'ap-southeast-5', city: 'Kuala Lumpur', country: 'Malaysia', area: 'asia-pacific', lat: 3.1, lng: 101.7, rate: 1.13 },
  { id: 'ap-southeast-7', city: 'Bangkok', country: 'Thailand', area: 'asia-pacific', lat: 13.8, lng: 100.5, rate: 1.13 },
  { id: 'ap-southeast-3', city: 'Jakarta', country: 'Indonesia', area: 'asia-pacific', lat: -6.2, lng: 106.8, rate: 1.25 },
  { id: 'ap-east-1', city: 'Hong Kong', country: 'Hong Kong', area: 'asia-pacific', lat: 22.3, lng: 114.2, rate: 1.38 },
  { id: 'ap-east-2', city: 'Taipei', country: 'Taiwan', area: 'asia-pacific', lat: 25, lng: 121.5, rate: 1.3 },
  { id: 'ap-northeast-1', city: 'Tokyo', country: 'Japan', area: 'asia-pacific', lat: 35.7, lng: 139.7, rate: 1.29 },
  { id: 'ap-northeast-3', city: 'Osaka', country: 'Japan', area: 'asia-pacific', lat: 34.7, lng: 135.5, rate: 1.29 },
  { id: 'ap-northeast-2', city: 'Seoul', country: 'South Korea', area: 'asia-pacific', lat: 37.6, lng: 127, rate: 1.23 },
  { id: 'ap-southeast-2', city: 'Sydney', country: 'Australia', area: 'asia-pacific', lat: -33.9, lng: 151.2, rate: 1.25 },
  { id: 'ap-southeast-4', city: 'Melbourne', country: 'Australia', area: 'asia-pacific', lat: -37.8, lng: 145, rate: 1.25 },
  { id: 'ap-southeast-6', city: 'Auckland', country: 'New Zealand', area: 'asia-pacific', lat: -36.8, lng: 174.8, rate: 1.25 },
]
