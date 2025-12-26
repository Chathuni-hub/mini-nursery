import React from 'react';
import type { Plant } from '../types';

interface PlantCardProps {
    plant: Plant;
    onDelete: (id: number) => void;
}

const getLightIcon = (level: Plant['light']): string => {
    if (level === 'Bright') return '☀️';
    if (level === 'Medium') return '🌤️';
    if (level === 'Low') return '🌙';
    return '☀️';
};

const getWaterIcon = (need: Plant['water']): string => {
    if (need === 'Frequent') return '💧💧💧';
    if (need === 'Moderate') return '💧💧';
    if (need === 'Low') return '💧';
    return '💧';
};

const PlantCard: React.FC<PlantCardProps> = ({ plant, onDelete }) => {
    const handleViewDetails = () => {
        alert(`Viewing details for: ${plant.name}`);
    };

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                        <h4 className="card-title fw-bold m-0">{plant.name}</h4>
                        <small className="text-muted">{plant.scientific}</small>
                    </div>
                    <div className="d-flex gap-2">
                        <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={handleViewDetails}
                        >
                            View Details
                        </button>
                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() => onDelete(plant.id)}
                        >
                            Remove
                        </button>
                    </div>
                </div>

                <hr />

                <p className="card-text">{plant.description}</p>

                <div className="d-flex gap-2 mb-3">
                    <span className={`badge bg-${plant.difficulty === 'Easy' ? 'success' : plant.difficulty === 'Medium' ? 'warning' : 'danger'}`}>
                        Difficulty: {plant.difficulty}
                    </span>
                    {plant.rarity && (
                        <span className={`badge bg-${plant.rarity === 'Uncommon' ? 'info' : plant.rarity === 'Rare' ? 'primary' : 'secondary'}`}>
                            Rarity: {plant.rarity}
                        </span>
                    )}
                </div>

                <div className="d-flex justify-content-around border-top pt-3 text-center">
                    <div>
                        <p className="fw-bold m-0">Light Level:</p>
                        <span className="fs-5">{getLightIcon(plant.light)}</span>
                        <p className="text-muted m-0"><small>{plant.light}</small></p>
                    </div>
                    <div>
                        <p className="fw-bold m-0">Water Needs:</p>
                        <span className="fs-5">{getWaterIcon(plant.water)}</span>
                        <p className="text-muted m-0"><small>{plant.water}</small></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlantCard;