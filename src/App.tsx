import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./layouts/Navbar";
import Container from "./layouts/Container";
import Footer from "./layouts/Footer";

import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

import LoadingScreen from "./components/LoadingScreen";
import ScrollProgress from "./components/ScrollProgress";
// import CustomCursor from "./components/CustomCursor";

function App() {
  return (
    <Router>
      <LoadingScreen />
      <ScrollProgress />
      {/* <CustomCursor /> */}
      <Navbar />
      <Container>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Container>
      <Footer />
    </Router>
  );
}

export default App;
