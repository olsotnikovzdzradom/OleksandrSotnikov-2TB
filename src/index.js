 import React from 'react';
import ReactDOM from 'react-dom/client';
import Gamer from './Gamer.js';
import ButtonMsg from './ButtonMsg.js';
import GameList from './Games.js'
 

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <Gamer />
    <ButtonMsg />
    <GameList />
  </React.StrictMode>
);