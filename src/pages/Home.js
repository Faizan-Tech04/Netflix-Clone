import React from "react";
import Navbar from "../components/Navbar.js";
import Banner from "../components/Banner.js";
import Row from "../components/Row.js";
import requests from "../request.js";
import Footer from "../components/Footer.js";
import SearchBar from "../components/SearchBar.js";
import { useState } from "react";
import SearchResults from "../components/SearchResults.js";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  return (
    <>
      <Navbar />

      <Banner />
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <SearchResults searchTerm={searchTerm} />
      {!searchTerm && (
  <>
      <Row title="Trending Now" fetchUrl={requests.fetchTrending} />

      <Row title="Top Rated" fetchUrl={requests.fetchTopRated} />

      <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} />

      <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} />

      <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} />

      <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} />

      <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} />
</>
)}
      <Footer />
    </>
  );
}

export default Home;
