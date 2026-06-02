import { useState } from "react";
import { searchMovies } from "../services/api";
import MovieCard from "../components/MovieCard";
import Loading from "../components/Loading";

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (!query.trim()) return;

    setLoading(true);
    setError("");

    searchMovies(query)
      .then((res) => {
        setMovies(res.data.results);
        setLoading(false);
      })
      .catch(() => {
        setError("Midagi läks valesti. Proovi uuesti.");
        setLoading(false);
      });
  };

  return (
    <div className="container mt-3">
      <h2>Otsi filme</h2>

      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Otsi filmi..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button className="btn btn-primary" onClick={handleSearch}>
          Otsi
        </button>
      </div>

      {loading && <Loading />}

      {error && <p className="text-danger">{error}</p>}

      {!loading && movies.length === 0 && query && (
        <p>Ühtegi filmi ei leitud.</p>
      )}

      <div className="row">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Search;