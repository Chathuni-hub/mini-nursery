import React from 'react';

interface BannerProps {
    children: React.ReactNode;
}

const Banner: React.FC<BannerProps> = ({ children }) => {
    return (
        <div className="container px-4 py-3 bg-light rounded shadow-sm mb-4">
            {children}
        </div>
    );
};

export default Banner;