import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function GameList() {
    const games = [

        {
            name: "Minecraft",
            description: "Gra survivalowa w otwartym świecie.",
            img: "https://store-images.s-microsoft.com/image/apps.60323.14294656681058683.4d17bdd8-7026-429a-846f-cf7836bc9e56.a69e6905-8926-4a48-b243-14a039b97aae?mode=scale&q=90&h=1080&w=1920&format=jpg"
        },

        {
            name: "Cyberpunk 2077",
            description: "RPG w klimacie sci-fi.",
            img: "https://www.cyberpunk.net/build/images/social-thumbnail-en-ddcf4d23.jpg"
        } 
    ];

    return (
        <div className="container mt-5">
            <h3>Lista elementów portalu</h3>
            <ol>
                {games.map((game_data, index ) => (
                    <li key={index} className="list-group-item d-flex flex-column mb-3 p-3">
                        <h3>{game_data.name}</h3>
                        <img src={game_data.img} alt={game_data.name} className="img-fluid mb-2" width={800}></img>
                        <p>{game_data.description}</p>
                    </li>
                ))}
            </ol>
        </div>
    );
}