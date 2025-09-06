import { Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";



import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import Rent from "./Pages/Rent";
import Buy from "./Pages/Buy";
import Blog from "./Pages/Blog";
import AboutPage from "./pages/About_page";

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<AboutPage />}></Route>
        <Route path="/blog" element={<Blog />}></Route>
        <Route path="/buy" element={<Buy />}></Route>
        <Route path="/rent" element={<Rent />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
