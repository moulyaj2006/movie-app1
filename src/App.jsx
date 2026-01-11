import { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const searchMovies = async () => {
    if (!query) return;

    const res = await fetch(
      `https://www.omdbapi.com/?apikey=564727fa&s=${query}`
    );
    const data = await res.json();
    setMovies(data.Search || []);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎬 Movie App</h1>

      <input
        type="text"
        placeholder="Search movie..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={searchMovies}>Search</button>

      <div style={{ display: "flex", flexWrap: "wrap", marginTop: "20px" }}>
        {movies.map((movie) => (
          <div key={movie.imdbID} style={{ margin: "10px" }}>
            <img src={movie.Poster} alt="" width="150" />
            <p>{movie.Title}</p>
            <p>{movie.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
