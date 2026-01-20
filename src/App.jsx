import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Category from "./pages/category";
import Local from "./pages/local";

const App = () => {
  return (
    <BrowserRouter>
      <div id="wrap">
        <Routes>
          {/* 화면에 보이는영역 */}
          <Route path="/" element={<Home />} />
          <Route path="/local" element={<Local />} />
          <Route path="/category" element={<Category />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
