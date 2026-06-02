import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div className="col-md-3 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          className="card-img-top"
          alt={movie.title}
        />

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{movie.title}</h5>

          <p className="card-text">
            Rating: {movie.vote_average}
          </p>

          <Link
            to={`/movie/${movie.id}`}
            className="btn btn-primary mt-auto"
          >
            Vaata
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;