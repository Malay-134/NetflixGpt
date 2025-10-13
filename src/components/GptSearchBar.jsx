import { useRef } from "react";
import client from "../utils/openai";

const GptSearchBar = () => {
  const searchText = useRef(null);
  const handleSearch = async () => {
    const gptQuery =
      "Act as a movie recommendation systemm and suggest some movies for the query" +
      searchText.current.value +
      ". only give me names of 5 movies, comma seperated like the example result given ahead. Example Result: Gadar,Don,Murder,Kick,Koi Mil Gaya";
    try {
      const completion = await client.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: gptQuery }],
      });
      console.log(completion.choices[0]?.message?.content);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex justify-center items-center mt-20 px-4">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex w-full max-w-xl bg-black/70 border border-gray-700 rounded-full overflow-hidden shadow-lg"
      >
        <input
          ref={searchText}
          type="text"
          placeholder="What would you like to watch today?"
          className="flex-grow px-5 py-3 bg-transparent text-white placeholder-gray-400 focus:outline-none"
        />
        <button
          onClick={handleSearch}
          className="bg-red-600 hover:bg-red-700 px-6 py-3 text-white font-semibold transition-all duration-200"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
