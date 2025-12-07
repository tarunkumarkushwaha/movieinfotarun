import { useEffect, useState, useContext } from 'react'
import Moviedetail from './Moviedetail'
import { MovieContext } from '../context/MovieContext';

const Moviedetailpage = () => {
  const { movieList, loading, error } = useContext(MovieContext);
  const movieid = new URLSearchParams(location.search).get('id')

  return (
    <>
      <div className="moviedetailpage">
        <span className="back-button" onClick={() => history.back()}>
          <i className="fa-solid fa-arrow-left"></i>&nbsp; Back
        </span>
        {movieList ? <Moviedetail movieid={movieid} moviedata={movieList} /> : <div>Please wait</div>}
      </div>
    </>
  )
}

export default Moviedetailpage