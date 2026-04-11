import { Route, Routes } from "react-router-dom";
import { AllCats } from "./pages/AllCats";
import { LikedCats } from "./pages/LikedCats";
import { MainLayout } from "./common/components/MainLayout/MainLayout";
import { useCats } from "./common/hooks/useCats";

function App() {
  const { cats,
    loading,
    hasMore,
    favorites,
    fetchCats,
    toggleFavorite,
    isFavorite, } = useCats()

  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<AllCats
            cats={cats}
            loading={loading}
            hasMore={hasMore}
            fetchCats={fetchCats}
            toggleFavorite={toggleFavorite}
            isFavorite={isFavorite} />} />
          <Route path="/LikedCats" element={<LikedCats
            favorites={favorites}
            toggleFavorite={toggleFavorite} />} />
        </Route>
      </Routes>
    </>
  )
}

export default App




