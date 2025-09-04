import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SuperadminDashboard from "./pages/SuperadminDashboard";
import NormalAdmin from "./pages/NormalAdmin";
import ProductDetails from "./pages/ProdutcDetails";
import NormalUserDashboard from "./pages/NormalUserDashboard";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-16"> {/* push content below navbar */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/SuperadminDashboard" element={<SuperadminDashboard />} />
          <Route path="/NormalAdmin" element={<NormalAdmin/>} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/NormalUserDashboard" element={<NormalUserDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
