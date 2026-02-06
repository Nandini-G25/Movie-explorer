const API_KEY = "6cc7f3aa";
const BASE_URL = "https://www.omdbapi.com/";

export async function fetchMovies(search) {
    const response = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&s=${search}`
    );

    const data = await response.json();
    return data.Search || [];
}
