import React, { useEffect, useState } from "react";
import axios from "../axios";
import movieTrailer from "movie-trailer";
import YouTube from "react-youtube";
import "./Row.css";
import Modal from "./Modal.js";
import Skeleton from "./Skeleton.js";

function Row({ title, fetchUrl }) {
  const [movies, setMovies] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);

      const request = await axios.get(fetchUrl);

      setMovies(request.data.results);

      setLoading(false);

      return request;
    }

    fetchData();
  }, [fetchUrl]);

  const handleClick = (movie) => {
    setSelectedMovie(movie);
    if (trailerUrl) {
      setTrailerUrl("");
    } else {
      movieTrailer(
        `${movie?.name || movie?.title || movie?.original_name} trailer`,
      )
        .then((url) => {
          if (!url) {
            alert("Trailer not available");
            return;
          }

          try {
            const urlParams = new URLSearchParams(new URL(url).search);

            setTrailerUrl(urlParams.get("v"));
          } catch (err) {
            alert("Trailer not available");
            console.log(err);
          }
        })
        .catch((error) => {
          console.log(error);
          alert("Trailer not available for this movie");
        });
    }
  };

  return (
    <div className="row">
      <h2>{title}</h2>
      {loading ? (
        <Skeleton />
      ) : (
        <div className="row_posters">
          {movies.map((movie) => (
            <div className="poster_container" key={movie.id}>
              <img
                onClick={() => handleClick(movie)}
                className="row_poster"
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.name}
              />

              <div className="poster_info">
                <h4>{movie.title || movie.name}</h4>

                <p>⭐ {movie.vote_average}</p>

                <p>{movie.release_date || movie.first_air_date}</p>
              </div>
            </div>
          ))}
        </div>
      )}
      {trailerUrl && (
        <div className="youtube_container">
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
        </div>
      )}
      <Modal movie={selectedMovie} closeModal={() => setSelectedMovie(null)} />
    </div>
  );
}

export default Row;
