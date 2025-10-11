import MovieCard from "./MovieCard";

const MovieList = ({ title, movies = [] }) => {
  if (!movies.length) return null;

  return (
    <div className="px-6 py-4">
      <h2 className="text-2xl font-semibold text-white mb-3">{title}</h2>
      <div className="flex overflow-x-scroll scrollbar-hide space-x-4">
        {movies?.map((movie) => (
          <MovieCard
            key={movie.id}
            posterPath={movie.poster_path}
            title={movie.title}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieList;

