import BannerCarousel from "../../components/bannercarousel/BannerCarousel";
import DashboardCards from "../../components/dashboardcards/DashboardCards";
import { useEffect, useState } from "react";
import api from "../../services/api";
import Swal from "sweetalert2";
import { useAuth } from "../../context/AuthContext";

function Home() {
  const { user } = useAuth();

  return (
    <>
      <BannerCarousel />
      <div className="container my-5">
        <h2 className="mb-4 aqua">Welcome, {user?.name}</h2>
        <p className="aqua">Select an action from the options below:</p>
        <DashboardCards />
      </div>
    </>
  );
}

export default Home;
