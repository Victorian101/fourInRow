import './App.css'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import LandingPage from "./LandingPage.jsx";
import GamePage from "./GamePage.jsx";
import WinnerPage from "./WinnerPage.jsx";

function App() {

  return (
    <>

        <BrowserRouter>
            <Routes>
                <Route path={"/"} element={<LandingPage />} />
                <Route path={"/game"} element={<GamePage />} />
                <Route path={"/winner"} element={<WinnerPage />} />
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
