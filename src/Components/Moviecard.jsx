import { Link } from 'react-router-dom'

const Moviecard = ({ name, image, id }) => {
    return (
        <>
            <Link className="movie-card" to={`/movie?id=${id}`}>
                {image == "#" ? "" :<img src={image} alt={name} />}
                <div className="card-text">
                    <h3 className="card-title">{name}</h3>
                </div>
            </Link>
        </>
    )
}

export default Moviecard