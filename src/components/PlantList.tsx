import React from 'react';
import type { Plant } from '../types';

interface PlantListProps {
    plants: Plant[];
    selectedId: number | null;
    onSelect: (plant: Plant) => void;
}

const PlantList: React.FC<PlantListProps> = ({ plants, selectedId, onSelect }) => {
    return (
        <div className="list-group shadow-sm">
            {plants.map(plant => (
                <a
                    key={plant.id}
                    href="#"
                    className={`list-group-item list-group-item-action ${plant.id === selectedId ? 'active' : ''}`}
                    onClick={(e) => {
                        e.preventDefault();
                        onSelect(plant);
                    }}
                    style={{ cursor: 'pointer' }}
                >
                    <div className="d-flex w-100 justify-content-between align-items-center">
                        <h6 className="mb-1 fw-bold">{plant.name}</h6>
                        <div className="d-flex gap-2">
                            <span className={`badge rounded-pill bg-${plant.difficulty === 'Easy' ? 'success' : plant.difficulty === 'Medium' ? 'warning' : 'danger'}`}>
                                {plant.difficulty}
                            </span>
                            {plant.rarity && (
                                <span className={`badge rounded-pill bg-${plant.rarity === 'Uncommon' ? 'info' : plant.rarity === 'Rare' ? 'primary' : 'secondary'}`}>
                                    {plant.rarity}
                                </span>
                            )}
                        </div>
                    </div>
                    <small className="text-muted">{plant.scientific}</small>
                </a>
            ))}
            {plants.length === 0 && (
                <div className="list-group-item text-center text-muted">No plants match the current filters.</div>
            )}
        </div>
    );
};

export default PlantList;