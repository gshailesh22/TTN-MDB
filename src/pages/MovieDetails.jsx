import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovieDetails } from "../features/movies/moviesSlice";
import { useParams } from "react-router-dom";

const MovieDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedMovie } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchMovieDetails(id));
  }, [dispatch, id]);

  if (!selectedMovie) return null;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">{selectedMovie.title}</h1>
      <p className="my-2">{selectedMovie.overview}</p>
      <h3 className="font-semibold mt-4">Cast</h3>
      <ul>
        {selectedMovie.credits.cast.slice(0, 5).map((c) => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default MovieDetails;
