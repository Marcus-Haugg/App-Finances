import React from 'react';
import PropTypes from 'prop-types';
import './Input.css';

const Input = ({
    label,
    error,
    id,
    className = '',
    ...props
}) => {
    const inputId = id || props.name || Math.random().toString(36).substr(2, 9);

    return (
        <div className={`input-group ${className}`}>
            {label && (
                <label htmlFor={inputId} className="input-label">
                    {label}
                </label>
            )}
            <input
                id={inputId}
                className={`input-field ${error ? 'error' : ''}`}
                {...props}
            />
            {error && <span className="input-error-msg">{error}</span>}
        </div>
    );
};

Input.propTypes = {
    label: PropTypes.string,
    error: PropTypes.string,
    id: PropTypes.string,
    name: PropTypes.string, // Used for id fallback
    className: PropTypes.string,
};

export default Input;
