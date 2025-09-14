import React from 'react';
import ReactDOM from 'react-dom';
import Head from './components/Head';
import Body from './components/Body';
import { BrowserRouter } from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Head />
    <Body />
  </BrowserRouter>
);