import { IMG_CDN } from "../utils/constants";

const MovieCard = ({ posterPath, title }) => {
  if (!posterPath) return null; // skip if image not found

  return (
    <div className="w-36 md:w-40 lg:w-44 flex-shrink-0 transform transition duration-300 hover:scale-110 hover:z-10 cursor-pointer">
      <img
        className="w-full h-64 object-cover rounded-md shadow-md"
        src={IMG_CDN + posterPath}
        alt={title}
        loading="lazy"
      />
    </div>
  );
};

export default MovieCard;
