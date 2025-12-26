// src/services/UserService.ts

import axios from 'axios';
import type { User } from '../types';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Fetches all users from the JSONPlaceholder API.
 * @returns A promise that resolves to an array of User objects.
 */
export const getUsers = async (): Promise<User[]> => {
    const response = await axios.get<User[]>(API_URL);
    return response.data;
};

/**
 * Fetches a single user by ID.
 * @param id The ID of the user to fetch.
 * @returns A promise that resolves to a single User object.
 */
export const getUser = async (id: number): Promise<User> => {
    const response = await axios.get<User>(`${API_URL}/${id}`);
    return response.data;
};