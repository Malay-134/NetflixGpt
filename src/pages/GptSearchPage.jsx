import GptMovieSuggestion from "../components/GptMovieSuggestion";
import GptSearchBar from "../components/GptSearchBar";
import Header from "../components/Header";

const GptSearchPage = () => {
  return (
    <div>
      <Header/>
      <GptSearchBar />
      <GptMovieSuggestion />
    </div>
  );
};

export default GptSearchPage;
