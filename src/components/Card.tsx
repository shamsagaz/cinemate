import { Link } from 'react-router-dom';

function Card({ movie }: { movie?: any }) {
  const image = `https://image.tmdb.org/t/p/w500/${movie.poster_path}`;

  return (
    <div className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-base shadow-xs">
      <Link to={`/movie/${movie.id}`}>
        <img className="rounded-base w-5xl min-h-5" src={image} alt="" />
      </Link>

      <Link to={`/movie/${movie.id}`}>
        <h5 className="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading">
          {movie.title}
        </h5>
      </Link>

      <p className="mb-6 text-body">{movie.overview}</p>
    </div>
  );
}

export default Card;
