import { useEffect, useState } from "react"

// Note :- if we want to generate joke initially on page load then we can use useEffect to perform side effect.
// or we can call the function in state initialisation it give the result in console but not change ui 
// because it return state with promises, no value and we have to declaire function early before state.

export default function Joke() {
    let [joke, setJoke] = useState({});
    let Url = "https://official-joke-api.appspot.com/random_joke";

    const getJoke = async () => {
        const response = await fetch(Url);
        let jsonjoke = await response.json();
        setJoke({ setup: jsonjoke.setup, punchline: jsonjoke.punchline });
    }

    useEffect(() => {
        async function firstJoke() {
            getJoke();
        }
        firstJoke();
    }, [])

    return (
        <div>
            <h3>Your Daily Doge of Jokes!</h3>
            <p>{joke.setup}</p>
            <p>{joke.punchline}</p>
            <button onClick={getJoke}>Get Joke!</button>
        </div>
    )
}