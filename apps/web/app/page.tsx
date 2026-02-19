import React from 'react';

export default function HomePage() {
  const serverTime = new Date().toISOString();

  return (
    <div>
      <h1>Industry-Level Portfolio Platform</h1>
      <p>Server time: {serverTime}</p>
    </div>
  );
}
