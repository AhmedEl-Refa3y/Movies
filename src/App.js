import React, { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import MoviesList from "./components/MoviesList";
import MovieDetails from "./components/MovieDetails";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

// TMDB API Configuration
const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

// Main Application Content
function AppContent() {
  const [movies, setMovies] = useState([]);
  const [pageCount, setPageCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch Movies from TMDB API
  const fetchMovies = async (endpoint, params = {}) => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${BASE_URL}${endpoint}`, {
        params: {
          api_key: API_KEY,
          language: "ar",
          ...params,
        },
      });

      setMovies(response.data.results || []);
      setPageCount(response.data.total_pages || 0);
    } catch (err) {
      console.error("TMDB API Error:", err.response?.data || err.message);

      setError(
        err.response?.data?.status_message ||
          err.message ||
          "حدث خطأ أثناء تحميل الأفلام",
      );

      setMovies([]);
      setPageCount(0);
    } finally {
      setLoading(false);
    }
  };

  // Get Popular Movies
  const getAllMovies = () => {
    fetchMovies("/movie/popular");
  };

  // Get Movies by Page Number
  const getPage = (page) => {
    fetchMovies("/movie/popular", { page });
  };

  // Search Movies
  const search = (word) => {
    if (!word.trim()) {
      getAllMovies();
    } else {
      fetchMovies("/search/movie", {
        query: word,
      });
    }
  };

  // Load Movies When Application Starts
  useEffect(() => {
    getAllMovies();
  }, []);

  return (
    <div>
      <NavBar search={search} />

      <div className="main p-3">
        {loading && (
          <p className="text-center text-white">جاري تحميل الأفلام...</p>
        )}

        {error && <p className="text-center text-danger">{error}</p>}

        {!loading && !error && movies.length === 0 && (
          <p className="text-center text-white">لا توجد أفلام لعرضها</p>
        )}

        <Routes>
          <Route
            path="/"
            element={
              <MoviesList
                movies={movies}
                getPage={getPage}
                pageCount={pageCount}
              />
            }
          />

          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </div>
    </div>
  );
}

// Application Router
function App() {
  return (
    <BrowserRouter basename="/Movies">
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
