import React from 'react';

import './src/styles/global.css';
import './src/styles/motion.css';
import RootElement from './src/components/layout/root-element';
import { GatsbyBrowser } from 'gatsby';

export const wrapPageElement: GatsbyBrowser["wrapPageElement"] = ({ element, props }) => {
  return <RootElement location={props.location?.pathname}> {element} </RootElement>;
};

// gatsby-browser.tsx
