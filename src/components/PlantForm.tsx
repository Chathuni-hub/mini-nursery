import React, { useState } from 'react';
import type { Plant, Difficulty, LightLevel, WaterNeed, Rarity } from '../types';

type NewPlant = Omit<Plant, 'id'>;

interface PlantFormProps {
    onAdd: (plant: NewPlant) => void;
}

const initialFormState: NewPlant = {
    name: '',
    scientific: '',
    difficulty: 'Easy',
    light: 'Medium',
    water: 'Moderate',
    rarity: 'Common',
    description: '',
};

const PlantForm: React.FC<PlantFormProps> = ({ onAdd }) => {
    const [formData, setFormData] = useState<NewPlant>(initialFormState);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            alert("Plant name is required!");
            return;
        }

        onAdd(formData);
        setFormData(initialFormState);
    };

    const handleClear = () => {
        setFormData(initialFormState);
    }

    return (
        <div className="card shadow-sm p-4">
            <h3 className="mb-3">Add New Plant</h3>
            <form onSubmit={handleSubmit}>
                <div className="row g-3 mb-3">
                    <div className="col-md-6">
                        <label htmlFor="name" className="form-label">Plant Name <span className="text-danger">*</span></label>
                        <input
                            type="text"
                            className="form-control"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="scientific" className="form-label">Scientific Name</label>
                        <input
                            type="text"
                            className="form-control"
                            id="scientific"
                            name="scientific"
                            value={formData.scientific || ''}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="row g-3 mb-3">
                    <div className="col-md-4">
                        <label htmlFor="difficulty" className="form-label">Difficulty</label>
                        <select className="form-select" id="difficulty" name="difficulty" value={formData.difficulty} onChange={handleChange}>
                            {(['Easy', 'Medium', 'Hard'] as Difficulty[]).map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>
                    <div className="col-md-4">
                        <label htmlFor="light" className="form-label">Light</label>
                        <select className="form-select" id="light" name="light" value={formData.light} onChange={handleChange}>
                            {(['Low', 'Medium', 'Bright'] as LightLevel[]).map(l => <option key={l} value={l}>{l}</option>)}
                        </select>
                    </div>
                    <div className="col-md-4">
                        <label htmlFor="water" className="form-label">Water</label>
                        <select className="form-select" id="water" name="water" value={formData.water} onChange={handleChange}>
                            {(['Rare', 'Moderate', 'Frequent'] as WaterNeed[]).map(w => <option key={w} value={w}>{w}</option>)}
                        </select>
                    </div>
                </div>

                <div className="mb-3">
                    <label htmlFor="rarity" className="form-label">Rarity</label>
                    <select className="form-select" id="rarity" name="rarity" value={formData.rarity} onChange={handleChange}>
                        {(['Common', 'Uncommon', 'Rare'] as Rarity[]).map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                </div>

                <div className="mb-4">
                    <label htmlFor="description" className="form-label">Description</label>
                    <textarea
                        className="form-control"
                        id="description"
                        name="description"
                        rows={3}
                        value={formData.description}
                        onChange={handleChange}
                    ></textarea>
                </div>

                <div className="d-flex gap-2 justify-content-end">
                    <button type="button" className="btn btn-secondary" onClick={handleClear}>Clear</button>
                    <button type="submit" className="btn btn-success">Add Plant</button>
                </div>
            </form>
        </div>
    );
};

export default PlantForm;