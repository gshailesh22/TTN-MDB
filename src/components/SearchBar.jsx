import { useDispatch } from "react-redux";
import { searchMovies, setSearchQuery } from "../features/movies/moviesSlice";

const SearchBar = () => {
  const dispatch = useDispatch();

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value;
    dispatch(setSearchQuery(query));
    dispatch(searchMovies({ query, page: 1 }));
  };

  return (
    <form onSubmit={handleSearch} className="p-4">
      <input
        name="search"
        placeholder="Search movies..."
        className="w-full p-2 border rounded"
      />
    </form>
  );
};

export default SearchBar;
