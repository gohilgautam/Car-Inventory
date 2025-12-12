import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import ViewCars from "./pages/ViewCars";
import AddCar from "./pages/AddCar";
import EditCar from "./pages/EditCar";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="view-cars" element={<ViewCars />} />
          <Route path="add-car" element={<AddCar />} />
          <Route path="edit-car/:id" element={<EditCar />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  );
}
