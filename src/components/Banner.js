import React, { useState, useEffect } from "react";
import axios from "../axios";
import requests from "../request.js";
import "./Banner.css";
import movieTrailer from "movie-trailer";
import YouTube from "react-youtube";

function Banner() {
  const [movie, setMovie] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(requests.fetchNetflixOriginals);

      setMovies(request.data.results);

      setMovie(
        request.data.results[
          Math.floor(Math.random() * request.data.results.length)
        ],
      );

      return request;
    }

    fetchData();
  }, []);
  useEffect(() => {
    if (movies.length === 0) return;

    const interval = setInterval(() => {
      const randomMovie = movies[Math.floor(Math.random() * movies.length)];

      setMovie(randomMovie);
    }, 5000);

    return () => clearInterval(interval);
  }, [movies]);

  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  }
  const addToMyList = () => {
    const savedMovies = JSON.parse(localStorage.getItem("myList")) || [];

    const alreadyExists = savedMovies.find((item) => item.id === movie.id);

    if (alreadyExists) {
      alert("Movie already added!");
      return;
    }

    savedMovies.push(movie);

    localStorage.setItem("myList", JSON.stringify(savedMovies));

    alert("Added to My List ❤️");
  };
  const handlePlay = () => {
    if (trailerUrl) {
      setTrailerUrl("");
      return;
    }

    movieTrailer(movie?.name || movie?.title || movie?.original_name)
      .then((url) => {
        const urlParams = new URLSearchParams(new URL(url).search);

        setTrailerUrl(urlParams.get("v"));
      })
      .catch(() => {
        alert("Trailer not available");
      });
  };

  return (
    <>
      <header
        className="banner"
        style={{
          backgroundSize: "cover",
          backgroundImage: `url(
        https://image.tmdb.org/t/p/original/${movie?.backdrop_path}
      )`,
          backgroundPosition: "center center",
        }}
      >
        <div className="banner_contents">
          <h1 className="banner_title">
            {movie?.title || movie?.name || movie?.original_name}
          </h1>

          <div className="banner_buttons">
            <button className="banner_button" onClick={handlePlay}>
              ▶ Play
            </button>

            <button className="banner_button" onClick={addToMyList}>
              My List
            </button>
          </div>

          <h1 className="banner_description">
            {truncate(movie?.overview, 150)}
          </h1>
        </div>

        <div className="banner_fadeBottom"></div>
      </header>

      {trailerUrl && (
        <div className="banner_trailer">
          <YouTube
            videoId={trailerUrl}
            opts={{
              height: "450",
              width: "100%",
              playerVars: {
                autoplay: 1,
              },
            }}
          />
        </div>
      )}
    </>
  );
}
export default Banner;
