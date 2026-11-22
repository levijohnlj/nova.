import React from 'react';

export const SectionHeader = ({ marker, title, description, isDark = false, className = '' }) => {
  return (
    <div className={`section-header-row ${isDark ? 'hairline-dark-bottom' : ''} ${className}`}>
      <div>
        {marker && <div className={`section-marker ${isDark ? 'dark' : ''}`}>{marker}</div>}
        <h2 className="section-header-title" style={{ marginTop: marker ? '8px' : '0' }}>
          {title}
        </h2>
      </div>
      {description && <p className="section-header-desc">{description}</p>}
    </div>
  );
};
