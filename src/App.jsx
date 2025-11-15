import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [pokemons, setPokemons] = useState([]);

    useEffect(() => {
        async function getPokemons() {
            const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
            const data = await res.json();

            const fullData = await Promise.all(
                data.results.map(async (item) => {
                    const resp = await fetch(item.url);
                    return await resp.json();
                })
            );

            setPokemons(fullData);
        }

        getPokemons();
    }, []);

    return (
        <div className="wrapper">
            <h1>Pokemon List</h1>

            <div className="cards">
                {pokemons.map((poke) => (
                    <div className="card" key={poke.id}>
                        <img src={poke.sprites.front_default} alt={poke.name} />
                        <p>{poke.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;