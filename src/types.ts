// src/types.ts

// Enum for string literal types
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type LightLevel = 'Low' | 'Medium' | 'Bright';
export type WaterNeed = 'Low' | 'Moderate' | 'Frequent';
export type Rarity = 'Common' | 'Uncommon' | 'Rare';

// Plant Type Definition
export interface Plant {
    id: number;
    name: string;
    scientific?: string;
    difficulty: Difficulty;
    light: LightLevel;
    water: WaterNeed;
    rarity?: Rarity;
    description: string;
}

// User Type Definition (for JSONPlaceholder)
export interface User {
    id: number;
    name: string;
    username?: string;
    email?: string;
    phone?: string;
    website?: string;
    company?: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
    address?: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        };
    };
}