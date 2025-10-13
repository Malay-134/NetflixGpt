import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";

const VideoBackground = ({ movieId }) => {
  const trailerId = useSelector((store) => store.movies?.trailerVideo);
  useMovieTrailer(movieId);

  return (
    <div className="w-full h-full">
      {trailerId ? (
        <iframe
          className="aspect-video"
          src={`https://www.youtube.com/embed/${trailerId?.key}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerId?.key}&modestbranding=1&showinfo=0`}
          title="Netflix Trailer"
          frameBorder="0"
          allow="autoplay; encrypted-media; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      ) : (
        <div className="w-full h-full bg-black flex items-center justify-center text-gray-400">
          Loading trailer...
        </div>
      )}
    </div>
  );
};

export default VideoBackground;
