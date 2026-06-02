import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/api";
import Loading from "../components/Loading";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);

    getMovieDetails(id)
      .then((res) => {
        setMovie(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Midagi läks valesti. Proovi uuesti.");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Loading />;

  if (error)
    return (
      <div className="container mt-3">
        <p className="text-danger">{error}</p>
      </div>
    );

  return (
    <div className="container mt-3">
      <div className="row">

        <div className="col-md-4">
          <img
            className="img-fluid"
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
        </div>

        <div className="col-md-8">
          <h2>{movie.title}</h2>

          <p>
            <strong>Kirjeldus:</strong> {movie.overview}
          </p>

          <p>
            <strong>Hinnang:</strong> {movie.vote_average}
          </p>

          <p>
            <strong>Release date:</strong> {movie.release_date}
          </p>
        </div>

      </div>
    </div>
  );
}

export default MovieDetails;