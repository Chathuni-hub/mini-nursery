import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import './index.css';
import type { Plant } from './types.ts';

const samplePlants: Plant[] = [
  {
    id: 1,
    name: 'Monstera Deliciosa',
    scientific: 'Monstera deliciosa',
    difficulty: 'Medium',
    light: 'Medium',
    water: 'Moderate',
    rarity: 'Uncommon',
    description: 'Known for its iconic split leaves and tropical look, the Swiss Cheese Plant is a popular indoor choice.'
  },
  {
    id: 2,
    name: 'Snake Plant',
    scientific: 'Dracaena trifasciata',
    difficulty: 'Easy',
    light: 'Low',
    water: 'Low',
    rarity: 'Common',
    description: 'A hardy, upright plant known for its air-purifying qualities and tolerance for neglect. Perfect for beginners.'
  },
  {
    id: 3,
    name: 'Fiddle Leaf Fig',
    scientific: 'Ficus lyrata',
    difficulty: 'Hard',
    light: 'Bright',
    water: 'Frequent',
    rarity: 'Rare',
    description: 'Features large, violin-shaped leaves. Requires consistent care and bright, indirect light to thrive.'
  },
];

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* 2. Pass sample data as prop */}
    <App initialPlants={samplePlants} />
  </React.StrictMode>,
);