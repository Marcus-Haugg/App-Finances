import React from 'react';
import PropTypes from 'prop-types';
import './Card.css';

const Card = ({ children, className = '', title, ...props }) => {
    return (
        <div className={`card ${className}`} {...props}>
            {title && (
                <div className="card-header">
                    <h3 className="card-title">{title}</h3>
                </div>
            )}
            <div className="card-body">
                {children}
            </div>
        </div>
    );
};

Card.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
    title: PropTypes.string,
};

export default Card;
