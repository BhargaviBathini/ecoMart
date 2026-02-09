import React from 'react';
import ModernSustainabilityDashboard from './ModernSustainabilityDashboard';

const DashboardHtml = () => {
  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'auto' }}>
      <ModernSustainabilityDashboard context="orders" />
    </div>
  );
};

export default DashboardHtml;