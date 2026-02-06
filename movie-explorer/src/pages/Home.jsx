import { useEffect, useState } from "react";
import { fetchMovies } from "../services/movieApi";
import MovieCard from "../components/MovieCard";

function Home({ searchTerm }) {
    
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    
    useEffect(() => {
        if (searchTerm.trim().length < 3){
            setMovies([]);
            setError("");
            return;
        }
        async function loadMovies() {
            try {
                setLoading(true);
                setError("");

                const result = await fetchMovies(searchTerm);
                
               
                
                setMovies(result);
            } catch(err) {
                setError("Something went wrong. Please try again.");
            } finally {
                setLoading(false);
            }
        }
        
        loadMovies();
    }, [searchTerm]);

    if (loading) {
        return(
            <p className="loading-text">
                Loading movies 🎬...
            </p>
        );
    }

    return (
        <div>
            <h2 style={{ textAlign:"center", marginBottom: "10px" }}>
                Search your favorite movies 🎬
            </h2>

            {searchTerm.trim().length === 0 && (
            <p style={{ textAlign: "center", color: "#666", marginTop: "20px" }}>
                Start typing a movie name 🍿
            </p>
            )}

            {searchTerm.trim().length > 0 && searchTerm.trim().length < 3 && (
            <p style={{ textAlign: "center", color: "#666", marginTop: "20px" }}>
                Type at least 3 letters 🔍
            </p>
            )}

            {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
            
            {!loading && !error && movies.length === 0 && searchTerm.trim().length >= 3 && (
                <p style={{ textAlign: "center", color: "#666", marginTop: "30px" }}>
                    😔 No movies found. Try another name.
                </p>
            )}


            <div className="movie-grid">
            {movies.map((movie) => (
                    <MovieCard key={movie.imdbID} movie={movie}/>
            ))}
            </div>
        </div>
    );
}

export default Home;
