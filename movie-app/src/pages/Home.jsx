import { useEffect, useState } from "react";
import { getPopularMovies } from "../services/api";
import MovieCard from "../components/MovieCard";
import Loading from "../components/Loading";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);

    getPopularMovies()
      .then((res) => {
        setMovies(res.data.results);
        setLoading(false);
      })
      .catch(() => {
        setError("Midagi läks valesti. Proovi uuesti.");
        setLoading(false);
      });
  }, []);

  if (loading) return <Loading />;

  if (error)
    return (
      <div className="container mt-3">
        <p className="text-danger">{error}</p>
      </div>
    );

  return (
    <div className="container mt-3">
      <h2>Populaarsed filmid</h2>

      <div className="row">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;