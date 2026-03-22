import React from 'react';

interface DashboardProps {
  state: 'loading' | 'empty' | 'error' | 'loaded';
  data?: string[];
}

const Dashboard: React.FC<DashboardProps> = ({ state, data = [] }) => {
  if (state === 'loading') {
    return <div>Loading...</div>;
  }

  if (state === 'empty') {
    return <div>No data available</div>;
  }

  if (state === 'error') {
    return <div>Error loading data</div>;
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <ul>
        {data.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;