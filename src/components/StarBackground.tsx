/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function StarBackground() {
  // We can define a set of static stars with different positions and speeds
  const stars = [
    { id: 1, top: '10%', left: '20%', size: '2px', type: 'star-slow' },
    { id: 2, top: '30%', left: '80%', size: '3px', type: 'star-fast' },
    { id: 3, top: '70%', left: '40%', size: '2px', type: 'star-medium' },
    { id: 4, top: '50%', left: '10%', size: '4px', type: 'star-slow' },
    { id: 5, top: '85%', left: '90%', size: '1.5px', type: 'star-medium' },
    { id: 6, top: '15%', left: '60%', size: '2px', type: 'star-fast' },
    { id: 7, top: '45%', left: '75%', size: '3px', type: 'star-slow' },
    { id: 8, top: '80%', left: '25%', size: '2px', type: 'star-fast' },
    { id: 9, top: '65%', left: '85%', size: '3px', type: 'star-medium' },
    { id: 10, top: '25%', left: '45%', size: '2px', type: 'star-slow' },
    { id: 11, top: '92%', left: '55%', size: '2.5px', type: 'star-fast' },
    { id: 12, top: '5%', left: '88%', size: '1px', type: 'star-slow' },
    { id: 13, top: '38%', left: '32%', size: '3px', type: 'star-medium' },
    { id: 14, top: '73%', left: '12%', size: '2px', type: 'star-slow' },
    { id: 15, top: '58%', left: '52%', size: '3.5px', type: 'star-fast' },
  ];

  return (
    <div className="space-bg">
      {stars.map((star) => (
        <div
          key={star.id}
          className={`star ${star.type}`}
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
          }}
        />
      ))}
    </div>
  );
}
