import React, { useState, useMemo } from 'react';
import type { Plant, Difficulty, User } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Banner from './components/Banner';
import PlantList from './components/PlantList';
import PlantCard from './components/PlantCard';
import PlantForm from './components/PlantForm';
import PeopleDropdown from './components/PeopleDropdown';

const initialPlants: Plant[] = [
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

interface AppProps {
  initialPlants: Plant[];
}

const App: React.FC<AppProps> = ({ initialPlants }) => {
  const [plants, setPlants] = useState<Plant[]>(initialPlants);
  const [selectedPlantId, setSelectedPlantId] = useState<number>(initialPlants[0]?.id || 0);
  const [searchText, setSearchText] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'All'>('All');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [selectedPerson, setSelectedPerson] = useState<User | null>(null);
  const selectedPlant = plants.find(p => p.id === selectedPlantId);

  const filteredPlants = useMemo(() => {
    return plants.filter(plant => {
      const matchesSearch = plant.name.toLowerCase().includes(searchText.toLowerCase());
      const matchesDifficulty = difficultyFilter === 'All' || plant.difficulty === difficultyFilter;
      return matchesSearch && matchesDifficulty;
    });
  }, [plants, searchText, difficultyFilter]);

  const handleAdd = (newPlant: Omit<Plant, 'id'>) => {
    const plantWithId: Plant = {
      ...newPlant,
      id: Date.now() + Math.random(),
    };
    setPlants(prev => [plantWithId, ...prev]);
    setSelectedPlantId(plantWithId.id);
    setSuccessMessage(`Successfully added ${plantWithId.name}!`);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleDelete = (id: number) => {
    setPlants(prev => prev.filter(p => p.id !== id));
    if (selectedPlantId === id) {

      setSelectedPlantId(filteredPlants[0]?.id || 0);
    }
  };

  const handleResetFilters = () => {
    setSearchText('');
    setDifficultyFilter('All');
  };

  const difficultyOptions: ('All' | Difficulty)[] = ['All', 'Easy', 'Medium', 'Hard'];

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <div className="container flex-grow-1">
        <Banner>
          <h2 className="text-center fw-bold mb-1">Welcome to the Mini Nursery</h2>
          <p className="text-center text-secondary">Manage your plant collection efficiently and effortlessly.</p>
        </Banner>

        {successMessage && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            {successMessage}
            <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close" onClick={() => setSuccessMessage(null)}></button>
          </div>
        )}

        <div className="row g-4">

          { }
          <div className="col-lg-4">
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Search plants by name..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>

            <div className="d-flex gap-2 mb-4">
              <select
                className="form-select"
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value as Difficulty | 'All')}
              >
                {difficultyOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <button className="btn btn-outline-secondary" onClick={handleResetFilters}>Reset</button>
            </div>

            <PlantList
              plants={filteredPlants}
              selectedId={selectedPlantId}
              onSelect={plant => setSelectedPlantId(plant.id)}
            />

            <PeopleDropdown onSelect={setSelectedPerson} />

          </div>

          { }
          <div className="col-lg-8">

            <PlantForm onAdd={handleAdd} />

            <h4 className="mt-4 mb-3 fw-bold">Featured Plant</h4>
            {selectedPlant ? (
              <PlantCard plant={selectedPlant} onDelete={handleDelete} />
            ) : (
              <div className="alert alert-warning text-center">Select a plant to view its details.</div>
            )}

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default App;