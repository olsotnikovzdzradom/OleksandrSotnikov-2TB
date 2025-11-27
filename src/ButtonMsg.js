import React, { useEffect, useState } from "react";
 
export default function ButtonMsg() {
  const [username, set_username] = useState("");
  useEffect(() => {
    const stored_username = sessionStorage.getItem("username");
 
    if (stored_username) {
      
      set_username(stored_username);
    }
  }, []);

  const on_button_click = (() => {
    const username = prompt("Wpisz imię");

    if (username) {

      sessionStorage.setItem("username", username);
      set_username(username);
    }
  });

  const stored_bg_color = sessionStorage.getItem("bg_color");
 
  return (
  <div style={{backgroundColor: `${stored_bg_color}`}}>
    <h2>Witaj ponownie, {username == "" ? "Guest" : username}!</h2>
    <br></br>
    <button onClick={on_button_click}>Przedstaw się</button>
  </div>);
}