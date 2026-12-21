import { Routes, Route } from "react-router";
import { Snowfall } from "falling-snow/react";

import MainLayout from "./components/MainLayout";
import DashboardLayout from "./components/DashboardLayout";
import ProductDetails from "./components/ProductDetails";

import Home from "./pages/home";
import Wishlist from "./pages/Wishlist";
import LoginRegister from "./pages/LoginRegister";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function App() {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/loginRegister" element={<LoginRegister />} />
          <Route path="/products/:productId" element={<ProductDetails />} />

          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>
      </Routes>

      <Snowfall />
    </>
  );
}

export default App;