import useFetchMovie from "../hooks/useFetchMovies";
import usePopularMovie from "../hooks/usePopularMovies";
import useTopRatedMovie from "../hooks/useTopRatedMovies";
import useUpcomingMovie from "../hooks/useUpcomingMovies";
import MainContainer from "./MainContainer";
import NetflixNavbar from "./Navbar";
import SecondaryContainer from "./SecondaryContainer";

const Browse = () => {
  useFetchMovie();
  usePopularMovie();
  useTopRatedMovie();
  useUpcomingMovie();
  return (
    <div className="text-white">
      <NetflixNavbar />
      <MainContainer />
      <SecondaryContainer />
      {/* <p>This is MainPage</p> */}
    </div>
  );
};

export default Browse;
