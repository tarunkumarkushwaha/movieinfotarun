import { useState, useContext } from "react";
import "./App.css";
import Header from "./Components/Header";
import Moviecardcontainer from "./Components/Moviecardcontainer";
import { MovieContext } from "./context/MovieContext";

function App() {
  const { movieList, loading, error } = useContext(MovieContext);
  const [query, setQuery] = useState("");

  if (error) {
    return <div style={{ padding: 20, color: "red" }}>Error: {error}</div>;
  }

  if (loading) {
    return <div style={{ padding: 20 }}>Loading… Please wait.</div>;
  }

  console.log(movieList)

  return (
    <>
      <Header setQuery={setQuery} />
      <Moviecardcontainer
        query={query}
        movielist={movieList}
      />
    </>
  );
}

export default App;

