import { useDispatch, useSelector } from "react-redux";
import {
  fetchPopularMovies,
  searchMovies,
  setPage,
} from "../features/movies/moviesSlice";

const Pagination = () => {
  const dispatch = useDispatch();
  const { page, totalPages, searchQuery } = useSelector(
    (state) => state.movies
  );

  const changePage = (newPage) => {
    dispatch(setPage(newPage));
    searchQuery
      ? dispatch(searchMovies({ query: searchQuery, page: newPage }))
      : dispatch(fetchPopularMovies(newPage));
  };

  return (
    <div className="flex justify-center gap-4 p-4">
      <button
        disabled={page === 1}
        onClick={() => changePage(page - 1)}
        className="px-3 py-1 bg-gray-200 rounded"
      >
        Prev
      </button>
      <span>{page}</span>
      <button
        disabled={page === totalPages}
        onClick={() => changePage(page + 1)}
        className="px-3 py-1 bg-gray-200 rounded"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
