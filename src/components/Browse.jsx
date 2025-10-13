import { useSelector } from "react-redux";
import useFetchMovie from "../hooks/useFetchMovies";
import usePopularMovie from "../hooks/usePopularMovies";
import useTopRatedMovie from "../hooks/useTopRatedMovies";
import useUpcomingMovie from "../hooks/useUpcomingMovies";
import MainContainer from "./MainContainer";
import NetflixNavbar from "./Navbar";
import SecondaryContainer from "./SecondaryContainer";
import { Store } from "lucide-react";
import GptSearchPage from "../pages/GptSearchPage";

const Browse = () => {
  const gptSwitch = useSelector((store) => store.gpt.toggleBtn);
  useFetchMovie();
  usePopularMovie();
  useTopRatedMovie();
  useUpcomingMovie();
  return (
    <div className="text-white">
      <NetflixNavbar />
      {gptSwitch ? (
        <GptSearchPage />
      ) : (
        <>
          <MainContainer />
          <SecondaryContainer />
        </>
      )}

      {/* <p>This is MainPage</p> */}
    </div>
  );
};

export default Browse;
