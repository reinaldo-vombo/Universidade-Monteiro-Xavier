import React from 'react'

import RootElement from './src/components/layout/root-element';
import { GatsbySSR } from 'gatsby';

export const wrapPageElement: GatsbySSR["wrapPageElement"] = ({ element, props }) => {
   return <RootElement location={props.location?.pathname}> {element} </RootElement>;
};