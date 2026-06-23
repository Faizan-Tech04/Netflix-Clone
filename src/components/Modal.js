import React from "react";
import "./Modal.css";

function Modal({ movie, closeModal }) {
  if (!movie) return null;

  return (
    <div className="modal_overlay">
      <div className="modal_content">
        <button className="close_btn" onClick={closeModal}>
          ✕
        </button>
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          style={{
            width: "200px",
            borderRadius: "10px",
            marginBottom: "20px",
          }}
        />

        <h1>{movie.title || movie.name}</h1>
        <h3>⭐ {movie.vote_average}/10</h3>

        <h4>📅 {movie.release_date || movie.first_air_date}</h4>
        <button
          className="fav_btn"
          onClick={() => {
            let saved = JSON.parse(localStorage.getItem("myList")) || [];

            saved.push(movie);

            localStorage.setItem("myList", JSON.stringify(saved));

            alert("Added to My List ❤️");
          }}
        >
          ❤️ Add To My List
        </button>

        <p>{movie.overview}</p>
      </div>
    </div>
  );
}

export default Modal;
