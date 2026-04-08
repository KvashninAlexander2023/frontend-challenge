import { Route, Routes } from "react-router-dom";
import { AllCats } from "./pages/AllCats";
import { LikedCats } from "./pages/LikedCats";
import { MainLayout } from "./common/components/MainLayout/MainLayout";

function App() {

  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<AllCats />} />
          <Route path="/LikedCats" element={<LikedCats />} />
        </Route>
      </Routes>
    </>
  )
}

export default App




