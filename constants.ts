import { Project, Service, Article, ProjectDetail } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    slug: 'obsidian-residence',
    title: 'OBSIDIAN RESIDENCE',
    category: 'Residential',
    location: 'Kyoto, Japan',
    year: '2023',
    image: 'https://picsum.photos/id/1/1200/800',
    description: 'A masterclass in shadow and light, utilizing charred cedar and concrete.',
  },
  {
    id: '2',
    slug: 'aether-gallery',
    title: 'AETHER GALLERY',
    category: 'Commercial',
    location: 'Berlin, Germany',
    year: '2022',
    image: 'https://picsum.photos/id/24/1200/800',
    description: 'Minimalist art space designed to disappear behind the artwork.',
  },
  {
    id: '3',
    slug: 'nordic-pavilion',
    title: 'NORDIC PAVILION',
    category: 'Public',
    location: 'Oslo, Norway',
    year: '2024',
    image: 'https://picsum.photos/id/42/1200/800',
    description: 'Sustainable timber structure integrating seamlessly with the forest.',
  },
  {
    id: '4',
    slug: 'desert-retreat',
    title: 'DUNES RETREAT',
    category: 'Residential',
    location: 'Joshua Tree, USA',
    year: '2023',
    image: 'https://picsum.photos/id/48/1200/800',
    description: 'Monolithic concrete forms rising from the desert sands.',
  },
  {
    id: '5',
    slug: 'urban-loft',
    title: 'URBAN VOID',
    category: 'Interior',
    location: 'New York, USA',
    year: '2021',
    image: 'https://picsum.photos/id/56/1200/800',
    description: 'Reimagining industrial heritage with ultra-modern intervention.',
  },
  {
    id: '6',
    slug: 'harbor-museum',
    title: 'HARBOR MUSEUM',
    category: 'Public',
    location: 'Copenhagen, Denmark',
    year: '2023',
    image: 'https://picsum.photos/id/26/1200/800',
    description: 'Waterfront cultural center connecting the city to the sea.',
  },
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Architecture',
    description: 'Comprehensive design from conceptualization to execution, focusing on timeless form.',
    icon: 'ruler',
  },
  {
    id: '2',
    title: 'Interior Design',
    description: 'Curating atmospheres through material, light, and bespoke furniture selection.',
    icon: 'home',
  },
  {
    id: '3',
    title: '3D Visualization',
    description: 'Photorealistic rendering to visualize space before it exists.',
    icon: 'box',
  },
  {
    id: '4',
    title: 'Project Management',
    description: 'Rigorous oversight ensuring design integrity is maintained throughout construction.',
    icon: 'layers',
  },
];

export const ARTICLES: Article[] = [
  {
    id: '1',
    slug: 'silence-in-design',
    title: 'The Architecture of Silence',
    excerpt: 'Why quiet spaces are the ultimate luxury in a noisy world.',
    date: 'Oct 12, 2023',
    category: 'Philosophy',
    image: 'https://picsum.photos/id/180/800/600',
  },
  {
    id: '2',
    slug: 'material-honesty',
    title: 'Material Honesty',
    excerpt: 'Exploring the raw beauty of untreated concrete and stone.',
    date: 'Sep 28, 2023',
    category: 'Materials',
    image: 'https://picsum.photos/id/190/800/600',
  },
  {
    id: '3',
    slug: 'light-as-material',
    title: 'Light as a Building Material',
    excerpt: 'Designing not just walls, but the shadows they cast.',
    date: 'Aug 15, 2023',
    category: 'Design',
    image: 'https://picsum.photos/id/200/800/600',
  },
];

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  'obsidian-residence': {
    slug: 'obsidian-residence',
    client: 'Private Commission',
    area: '450 m²',
    status: 'Completed',
    team: 'Hiroshi Tanaka, Sarah Miller',
    concept: 'The **Obsidian Residence** explores the dichotomy between the ancient and the modern. Situated in the historic district of Kyoto, the structure presents a humble, charred timber facade (*shou sugi ban*) to the street, respecting the local vernacular. \n\nInside, the space opens up into a brutalist concrete volume where light acts as the primary sculpting element. The central atrium, illuminated by a skylight that tracks the sun\'s path, serves as the spiritual heart of the home, changing character with the passing hours and seasons.',
    materials: 'The material palette is strictly limited to four elements: charred cedar, raw board-marked concrete, black steel, and linen. This restraint forces a focus on texture and light rather than ornamentation.',
    materialImages: [
      'https://picsum.photos/id/200/400/400?grayscale',
      'https://picsum.photos/id/201/400/400?grayscale',
      'https://picsum.photos/id/202/400/400?grayscale',
      'https://picsum.photos/id/203/400/400?grayscale'
    ],
    images: [
      'https://picsum.photos/id/1/1200/800',
      'https://picsum.photos/id/238/1200/800',
      'https://picsum.photos/id/239/1200/800',
      'https://picsum.photos/id/240/1200/800'
    ],
    floorPlan: 'https://picsum.photos/id/10/800/600?grayscale'
  },
  'aether-gallery': {
    slug: 'aether-gallery',
    client: 'Aether Foundation',
    area: '1,200 m²',
    status: 'Completed',
    team: 'Elena Fischer, Marcus Weber',
    concept: 'Designed for the display of contemporary minimalist art, **Aether Gallery** is an exercise in subtraction. The architecture retreats, providing a pure white void that allows the art to breathe. \n\nThe challenge was to create a space that feels limitless. We achieved this through the use of diffuse lighting systems hidden within the ceiling infrastructure, eliminating shadows and blurring the boundaries between wall and ceiling.',
    materials: 'White plaster, polished concrete floors, frosted glass, and aluminum. The acoustic treatment is invisible, integrated into the walls to ensure a hush that complements the visual silence.',
    materialImages: [
      'https://picsum.photos/id/210/400/400?grayscale',
      'https://picsum.photos/id/211/400/400?grayscale',
      'https://picsum.photos/id/212/400/400?grayscale'
    ],
    images: [
      'https://picsum.photos/id/24/1200/800',
      'https://picsum.photos/id/25/1200/800',
      'https://picsum.photos/id/26/1200/800',
    ],
    floorPlan: 'https://picsum.photos/id/20/800/600?grayscale'
  },
  'nordic-pavilion': {
    slug: 'nordic-pavilion',
    client: 'Ministry of Culture',
    area: '300 m²',
    status: 'Completed',
    team: 'Erik Johansen',
    concept: 'A temporary structure designed to leave no trace. The **Nordic Pavilion** is a celebration of sustainable forestry. Built entirely from locally sourced pine, the structure uses traditional joinery techniques, requiring no steel fasteners. \n\nThe pavilion acts as a lens, framing views of the surrounding forest. Its slatted facade filters light, mimicking the dappled sunlight found under the canopy of trees.',
    materials: 'Untreated pine, glass, rammed earth base.',
    materialImages: [
      'https://picsum.photos/id/220/400/400?grayscale',
      'https://picsum.photos/id/221/400/400?grayscale',
      'https://picsum.photos/id/222/400/400?grayscale'
    ],
    images: [
      'https://picsum.photos/id/42/1200/800',
      'https://picsum.photos/id/43/1200/800',
      'https://picsum.photos/id/44/1200/800',
    ],
    floorPlan: 'https://picsum.photos/id/30/800/600?grayscale'
  },
  'desert-retreat': {
    slug: 'desert-retreat',
    client: 'Confidential',
    area: '600 m²',
    status: 'Completed',
    team: 'Sarah Miller, David Chen',
    concept: 'Rising from the harsh landscape of Joshua Tree, the **Dunes Retreat** is a fortress against the elements and a sanctuary for its inhabitants. The heavy thermal mass of the concrete walls moderates the extreme temperature fluctuations of the desert. \n\nThe form is monolithic, appearing like a rock formation weathered by time. Large apertures are strategically placed to frame specific rock formations and the horizon, connecting the occupants to the vast scale of the landscape.',
    materials: 'Sand-tinted concrete, weathered steel, glass, travertine.',
    materialImages: [
      'https://picsum.photos/id/230/400/400?grayscale',
      'https://picsum.photos/id/231/400/400?grayscale',
      'https://picsum.photos/id/232/400/400?grayscale'
    ],
    images: [
      'https://picsum.photos/id/48/1200/800',
      'https://picsum.photos/id/49/1200/800',
      'https://picsum.photos/id/50/1200/800',
    ],
    floorPlan: 'https://picsum.photos/id/40/800/600?grayscale'
  },
  'urban-loft': {
    slug: 'urban-loft',
    client: 'Tech Entrepreneur',
    area: '250 m²',
    status: 'Completed',
    team: 'Marcus Weber',
    concept: 'Located in a former textile factory, this project was about uncovering the past while inserting the future. We stripped the space back to its brick and steel bones. \n\nA new "floating" mezzanine level was inserted, suspended from the existing steel trusses. This new volume houses the private quarters, leaving the ground floor as an expansive, open-plan living and gallery space.',
    materials: 'Exposed brick, blackened steel, oak flooring, brass accents.',
    materialImages: [
      'https://picsum.photos/id/240/400/400?grayscale',
      'https://picsum.photos/id/241/400/400?grayscale',
      'https://picsum.photos/id/242/400/400?grayscale'
    ],
    images: [
      'https://picsum.photos/id/56/1200/800',
      'https://picsum.photos/id/57/1200/800',
      'https://picsum.photos/id/58/1200/800',
    ],
    floorPlan: 'https://picsum.photos/id/50/800/600?grayscale'
  },
  'harbor-museum': {
    slug: 'harbor-museum',
    client: 'City of Copenhagen',
    area: '2,500 m²',
    status: 'In Progress',
    team: 'AESTHETE Collective',
    concept: 'The **Harbor Museum** bridges the gap between the city grid and the fluid organic forms of the waterfront. The building is conceived as a series of terraces stepping down to the water, creating public plazas at various levels. \n\nThe facade reflects the changing moods of the sea, clad in a custom glazed ceramic tile that shifts color from grey to blue depending on the sky.',
    materials: 'Ceramic tile, marine-grade concrete, glass, recycled teak.',
    materialImages: [
      'https://picsum.photos/id/250/400/400?grayscale',
      'https://picsum.photos/id/251/400/400?grayscale',
      'https://picsum.photos/id/252/400/400?grayscale'
    ],
    images: [
      'https://picsum.photos/id/26/1200/800',
      'https://picsum.photos/id/27/1200/800',
      'https://picsum.photos/id/28/1200/800',
    ],
    floorPlan: 'https://picsum.photos/id/60/800/600?grayscale'
  }
};