import React from 'react';
import './loader.scss';

const Loader = ({ text = "Loading..." }) => {
    return (
        <div className="loader-container">
            <div className="spinner"></div>
            <p className="loader-text">{text}</p>
        </div>
    );
};

export default Loader;
