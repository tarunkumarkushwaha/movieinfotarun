import { createContext, useState, useEffect, useRef } from "react";

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
    const [movieList, setMovieList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const cacheRef = useRef(null);

    useEffect(() => {
        if (cacheRef.current) {
            setMovieList(cacheRef.current);
            setLoading(false);   
            return;
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);

        async function fetchData() {
            try {
                setLoading(true); 

                const res = await fetch(
                    "https://api.tvmaze.com/search/shows?q=all",
                    { signal: controller.signal }
                );

                if (!res.ok) throw new Error("Network error: " + res.status);

                const data = await res.json();

                if (!Array.isArray(data)) {
                    throw new Error("Invalid response format");
                }

                const valid = data.every(
                    (m) => m.show && m.show.id && m.show.name
                );

                if (!valid) {
                    throw new Error("Malformed fields found in API response");
                }

                cacheRef.current = data;
                setMovieList(data);
            } catch (err) {
                if (err.name === "AbortError") {
                    setError("Request timed out");
                } else {
                    setError(err.message);
                }
            } finally {
                clearTimeout(timeoutId);
                setLoading(false);  
            }
        }

        fetchData();
    }, []);

    return (
        <MovieContext.Provider value={{ movieList, loading, error }}>
            {children}
        </MovieContext.Provider>
    );
};
