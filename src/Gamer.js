import React, { useEffect, useState } from "react";
 
export default function Gamer() {
  const colors = [
    "#ffd6d6",
    "#fffad6",
    "#deffd5",
    "#d6deff",
    "#f2d6ff"
  ];

  const quotes = [   "Fun fact: Creeper powstał przez przypadek!",   "Najlepszy build w grze zależy tylko od Ciebie.",   "Gry to świetny sposób na rozwój kreatywności." ];
 
  const [bg_color, set_bg_color] = useState("");
  const [quote, set_quote] = useState("");
  let color = 'white';
 
  useEffect(() => {
    const bg = colors[Math.floor(Math.random() * colors.length)];
      
    set_bg_color(bg);
    sessionStorage.setItem("bg_color", bg);


    //# cytaty
    const stored_quote = localStorage.getItem("qoute_of_the_day");

    if (stored_quote) {
      set_quote(stored_quote);
    }
    else {
      const random_quote = quotes[Math.floor(Math.random() * quotes.length)];

      set_quote(random_quote);
      localStorage.setItem("qoute_of_the_day", random_quote);
    }
  }, []);

  return (
    <div style={{backgroundColor: `${bg_color}`}}>
      <h1>Portal o grach komputerowych.</h1>
      <br></br>
      <p>Cytata dnia: </p>
      <p>{quote}</p>
      <br></br>
      <br></br>
    </div>
  );
}