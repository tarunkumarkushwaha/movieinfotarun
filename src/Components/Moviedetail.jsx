const Moviedetail = ({ moviedata, movieid }) => {
  let menu = moviedata.filter((data) => { return data.score == movieid })

  if (!menu) {
    return <div className="movie-detail">Movie not found</div>;
  }

  const show = menu[0]?.show || {};
  const image = show.image?.medium || "https://via.placeholder.com/210x295?text=No+Image";
  const name = show.name || "Untitled";
  const language = show.language || "Unknown";
  const genres = show?.genres || [];
  const summary = show.summary ? show.summary.replace(/<\/?[^>]+(>|$)/g, "") : "No summary available";
  const rating = show.rating?.average ?? "Not Rated";
  const runtime = show.runtime ?? "Unknown";

  return (
    <div className="movie-detail">
      <img src={image} alt={name} />
      <h1>{name}</h1>
      <b className="lang-padding">{language}</b>
      <div className="flex ">
        {Array.isArray(genres) && genres.length > 0 ? (
          genres.map((genre, index) => (
            <b key={index} className="lang-padding">
              {genre}
            </b>
          ))
        ) : (
          <b className="lang-padding">No Genres</b>
        )}
      </div>

       <div className="movie-meta">
                <p><strong>Rating:</strong> {rating}</p>
                <p><strong>Runtime:</strong> {runtime} minutes</p>
            </div>

      <div>{summary}</div>
    </div>
  );
}

export default Moviedetail
