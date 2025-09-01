export type Model = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  category: string;
  attributes: string;
};

export const models: Model[] = [
  {
    id: '1',
    title: 'Vintage Camera',
    description: 'A detailed model of a classic vintage camera, perfect for nostalgic scenes or close-up shots. Features intricate details on the lens, body, and dials.',
    imageUrl: 'https://picsum.photos/600/400',
    tags: ['retro', 'camera', 'photography', 'vintage', 'prop'],
    category: 'Props',
    attributes: 'Polygons: 15,234, Vertices: 14,890, Format: .fbx',
  },
  {
    id: '2',
    title: 'Cyberpunk Drone',
    description: 'A futuristic surveillance drone with a sleek, cyberpunk-inspired design. Includes emissive lighting for a high-tech feel.',
    imageUrl: 'https://picsum.photos/600/400?random=2',
    tags: ['sci-fi', 'drone', 'futuristic', 'cyberpunk', 'tech'],
    category: 'Vehicles',
    attributes: 'Polygons: 8,456, Vertices: 8,123, Format: .obj',
  },
  {
    id: '3',
    title: 'Medieval Knight Armor',
    description: 'Full plate armor set for a medieval knight. The model is PBR-ready and includes separate pieces for customization.',
    imageUrl: 'https://picsum.photos/600/400?random=3',
    tags: ['armor', 'medieval', 'knight', 'character', 'fantasy'],
    category: 'Characters',
    attributes: 'Polygons: 25,678, Vertices: 26,012, Format: .stl',
  },
  {
    id: '4',
    title: 'Low Poly Forest Asset Pack',
    description: 'A collection of low-poly trees, rocks, and foliage for creating stylized forest environments. Optimized for game development.',
    imageUrl: 'https://picsum.photos/600/400?random=4',
    tags: ['low-poly', 'nature', 'forest', 'game-asset', 'stylized'],
    category: 'Environments',
    attributes: 'Polygons: ~500 per asset, Format: .fbx',
  },
  {
    id: '5',
    title: 'Sci-Fi Corridor',
    description: 'A modular sci-fi corridor set, allowing for the creation of complex futuristic interiors. PBR textures included.',
    imageUrl: 'https://picsum.photos/600/400?random=5',
    tags: ['sci-fi', 'modular', 'environment', 'interior', 'space'],
    category: 'Environments',
    attributes: 'Polygons: 18,901, Vertices: 19,234, Format: .obj',
  },
  {
    id: '6',
    title: 'Stylized Fantasy Sword',
    description: 'A hand-painted, stylized sword perfect for a fantasy hero. Features a glowing gem on the hilt.',
    imageUrl: 'https://picsum.photos/600/400?random=6',
    tags: ['weapon', 'sword', 'fantasy', 'stylized', 'prop'],
    category: 'Props',
    attributes: 'Polygons: 2,100, Vertices: 2,050, Format: .fbx',
  },
];

export const aiHints = [
  'vintage camera',
  'cyberpunk drone',
  'knight armor',
  'low-poly forest',
  'sci-fi corridor',
  'fantasy sword',
];
