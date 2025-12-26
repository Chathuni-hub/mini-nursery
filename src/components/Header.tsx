import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="py-3 mb-4 border-bottom">
            <div className="container text-center">
                <h1 className="text-success fw-bold m-0">
                    🌿 Mini Plant Manager
                </h1>
            </div>
        </header>
    );
};

export default Header;