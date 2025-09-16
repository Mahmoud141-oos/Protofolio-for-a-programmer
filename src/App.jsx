import { Route, Routes } from "react-router-dom";
import Home from "./pages/1-home/Home";
import { useEffect, useState } from "react";
import { ScaleLoader } from "react-spinners";
import NavBar from "./components/1-navbar/NavBar";
import "bootstrap/dist/css/bootstrap.min.css";
import Projects from "./pages/2-projects/Projects";




const App = () => {
  // functions to change mouse style and color
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    document.addEventListener('mousemove', moveCursor);

    return () => {
      document.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  // function to show loading
  const [isLoading, setIsLoading] = useState(false)
  useEffect(() => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
    }, 3000);
  }, [])


  return (
    <div>
      {isLoading ? (
        <div className="preloader">
          {/* scaleloader */}
          <ScaleLoader
            color="#f87765"
            height={100}
            loading
            margin={10}
            className="Loading"
          />
          {/* mouse shap */}
          <div
            className="custom-cursor"
            style={{ left: `${position.x}px`, top: `${position.y}px` }}
          />
        </div>
      ) : (
        <>
          {/* mouse shap */}
          <div
            className="custom-cursor"
            style={{ left: `${position.x}px`, top: `${position.y}px` }}
          />
          {/* page content */}
          <NavBar />
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/projects" element={<Projects />}></Route>
          </Routes>
        </>
      )}
    </div>
  )
}

export default App