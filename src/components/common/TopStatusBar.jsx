import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export const TopStatusBar = () => {
  const { data } = usePortfolio();
  const [londonTime, setLondonTime] = useState('');
  const [tokyoTime, setTokyoTime] = useState('');

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      setLondonTime(
        now.toLocaleTimeString('en-GB', {
          timeZone: 'Europe/London',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        })
      );
      setTokyoTime(
        now.toLocaleTimeString('en-GB', {
          timeZone: 'Asia/Tokyo',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        })
      );
    };

    updateClocks();
    const timer = setInterval(updateClocks, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="top-status-bar" id="top-status-bar">
      <div className="site-container top-status-inner">
        <div className="top-status-left">
          {data.studio.copyright} — {data.studio.tagline}
        </div>
        <div className="top-status-right top-status-indicator">
          <span className="status-dot"></span>
          <span>{data.studio.locations}</span>
          <span style={{ margin: '0 4px', opacity: 0.4 }}>|</span>
          <span>LON {londonTime || '17:24'} • TYO {tokyoTime || '02:24'}</span>
        </div>
      </div>
    </div>
  );
};
