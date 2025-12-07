import { useNavigate } from 'react-router-dom'
export default function Header({setQuery}) {
  let navigate = useNavigate()
  const gotoHome = ()=>{
     navigate("/")

  }
  return (
    <header className="header-container">
      <div className="header-content" onClick={gotoHome}>
        <h2 className="title">
          MovieInfoTarun
        </h2>
        <div className="search-container">
      <i className="fa-solid fa-magnifying-glass"></i>
      <input
        onChange={(e) => setQuery(e.target.value.toLowerCase())}
        type="text"
        placeholder="Search for a movie or show..."
      />
    </div>
      </div>
    </header>
  )
}

