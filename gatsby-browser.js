import React from 'react';

import './src/styles/global.css';
import './src/styles/motion.css';
import RootElement from './src/components/layout/root-element';

export const wrapPageElement = ({ element }) => {
  return <RootElement>{element}</RootElement>;
};

// gatsby-browser.tsx
