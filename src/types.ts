export type ShapeType = 'ucgen' | 'kare' | 'dikdortgen' | 'cember';

export interface Vertex {
  id: number;
  x: number;
  y: number;
  label: string;
  name: string;
  color: string;
}

export interface Edge {
  id: number;
  from: number;
  to: number;
  color: string;
  label: string;
  name: string;
  lengthDescription?: string;
  path?: string; // For curved shapes if any
}

export interface RealLifeExample {
  id: string;
  name: string;
  category: string;
  iconName: string;
  emoji: string;
  description: string;
  shapeHint: string;
  funFact: string;
}

export interface ShapeData {
  id: ShapeType;
  name: string;
  title: string;
  slogan: string;
  badgeColor: string;
  accentColor: string;
  bgLight: string;
  edgeCount: number;
  vertexCount: number;
  definition: string;
  childFriendlyRule: string;
  specialNote?: string;
  vertices: Vertex[];
  edges: Edge[];
  realLifeExamples: RealLifeExample[];
  svgViewBox: string;
  polygonPoints?: string;
  funComparison?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  hint: string;
  options: {
    id: string;
    text: string;
    shapeId?: ShapeType;
    isCorrect: boolean;
    emoji?: string;
  }[];
  explanation: string;
  questionType: 'properties' | 'real_life' | 'compare' | 'mystery';
  relatedShape?: ShapeType;
}

export type ActiveTab = 'explore' | 'quiz' | 'count_game' | 'geoboard' | 'teacher_guide';
