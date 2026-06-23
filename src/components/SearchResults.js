import React, { useEffect, useState } from "react";
import axios from "../axios";
import movieTrailer from "movie-trailer";
import YouTube from "react-youtube";
import Modal from "./Modal";

function SearchResults({ searchTerm }) {
  const [results, setResults] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    async function fetchSearch() {
      if (!searchTerm) {
        setResults([]);
        return;
      }

      const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

      const request = await axios.get(
        `/search/movie?api_key=${API_KEY}&query=${searchTerm}`,
      );

      setResults(request.data.results);
    }

    fetchSearch();
  }, [searchTerm]);

  const handleClick = (movie) => {
    setSelectedMovie(movie);

    if (trailerUrl) {
      setTrailerUrl("");
    } else {
      movieTrailer(
        `${movie?.title || movie?.name || movie?.original_name} trailer`,
      )
        .then((url) => {
          const urlParams = new URLSearchParams(new URL(url).search);

          setTrailerUrl(urlParams.get("v"));
        })
        .catch(() => {
          alert("Trailer not available for this movie");
        });
    }
  };
  return (
    <div className="row">
      {searchTerm && <h2>Search Results</h2>}

      <div className="row_posters">
        {results.map((movie) => (
          <img
            key={movie.id}
            onClick={() => handleClick(movie)}
            className="row_poster"
            src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
            alt={movie.title}
          />
        ))}
      </div>
      {trailerUrl && (
        <YouTube
          videoId={trailerUrl}
          opts={{
            height: "390",
            width: "100%",
            playerVars: {
              autoplay: 1,
            },
          }}
        />
      )}
      <Modal movie={selectedMovie} closeModal={() => setSelectedMovie(null)} />
    </div>
  );
}

export default SearchResults;
