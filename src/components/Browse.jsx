import useFetchMovie from "../hooks/useFetchMovies";
import MainContainer from "./MainContainer";
import NetflixNavbar from "./Navbar";
import SecondaryContainer from "./SecondaryContainer";

const Browse = () => {
  useFetchMovie();
  return (
    <div className="text-white">
      <NetflixNavbar />
      <MainContainer/>
      <SecondaryContainer/>
      {/* <p>This is MainPage</p> */}
    </div>
  );
};

export default Browse;
