import { Link, Route, Routes } from "react-router-dom";

function App() {

  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/LikedCats">Liked Cats</Link>
      </nav>

      <Routes>
        <Route path="/" element={<AllCats />} />
        <Route path="/LikedCats" element={<LikedCats />} />
      </Routes>
    </>
  )
}

export default App


function AllCats() {
  return <h1>Все котики</h1>;
}

function LikedCats() {
  return <h1>Котики которые вам понравились</h1>;
}