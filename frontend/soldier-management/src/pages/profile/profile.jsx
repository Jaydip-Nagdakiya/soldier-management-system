import ProfileCard from "../../components/profilecard/ProfileCard";
import { useState, useEffect } from "react";
import api from "../../services/api";
import Swal from "sweetalert2";
import Loader from "../../components/loader/Loader";

function Profile() {
  const [profile, setProfile] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getProfile() {
      try {
        const response = await api.get("/profile");
        if (response.data.status) {
          setProfile(response.data.data);
          console.log(response.data.data);
        }
      } catch (error) {
        Swal.fire(
          "Error!",
          error.response?.data?.message || "Something went wrong.",
          "error",
        );
      } finally {
        setLoading(false);
      }
    }

    getProfile();
  }, []);

  if (loading) {
    return <Loader text="Loading Profile..." />;
  }

  return <ProfileCard profile={profile} />;
}

export default Profile;
