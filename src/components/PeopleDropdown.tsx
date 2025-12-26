import React, { useState, useEffect } from 'react';
import { getUsers } from '../services/UserService';
import type { User } from '../types';

interface PeopleDropdownProps {
    onSelect: (user: User | null) => void;
}

const PeopleDropdown: React.FC<PeopleDropdownProps> = ({ onSelect }) => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedUserId, setSelectedUserId] = useState<number | ''>('');
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const data = await getUsers();
                setUsers(data);
                setError(null);
            } catch (err) {
                console.error("Error fetching users:", err);
                setError("Failed to load people data.");
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    useEffect(() => {
        if (selectedUserId) {
            const user = users.find(u => u.id === selectedUserId) || null;
            setSelectedUser(user);
            onSelect(user);
        } else {
            setSelectedUser(null);
            onSelect(null);
        }
    }, [selectedUserId, users, onSelect]);

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const id = e.target.value === '' ? '' : parseInt(e.target.value);
        setSelectedUserId(id);
    };

    return (
        <div className="mt-4 mb-4">
            <label htmlFor="peopleSelect" className="form-label">Select a person</label>
            {loading && (
                <div className="text-center">
                    <div className="spinner-border text-success" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            )}
            {error && (
                <div className="alert alert-danger" role="alert">{error}</div>
            )}
            {!loading && !error && (
                <select
                    id="peopleSelect"
                    className="form-select"
                    value={selectedUserId}
                    onChange={handleChange}
                >
                    <option value="">-- Select a user --</option>
                    {users.map(user => (
                        <option key={user.id} value={user.id}>
                            {user.name} ({user.email})
                        </option>
                    ))}
                </select>
            )}

            {selectedUser && (
                <div className="card mt-3 bg-light border-success">
                    <div className="card-body p-3 small">
                        <h6 className="card-title m-0 fw-bold">{selectedUser.name}</h6>
                        <p className="card-text m-0">Email: {selectedUser.email}</p>
                        <p className="card-text m-0">Phone: {selectedUser.phone}</p>
                        <p className="card-text m-0">Company: {selectedUser.company?.name}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PeopleDropdown;