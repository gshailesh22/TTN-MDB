import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPopularMovies } from "../features/movies/moviesSlice";
import SearchBar from "../components/SearchBar";
import MovieGrid from "../components/MovieGrid";
import Pagination from "../components/Pagination";

const Home = () => {
  const dispatch = useDispatch();
  const { movies } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchPopularMovies(1));
  }, [dispatch]);

  return (
    <>
      <SearchBar />
      <MovieGrid movies={movies} />
      <Pagination />
    </>
  );
};

export default Home;
