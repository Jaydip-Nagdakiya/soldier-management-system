import MyMissionTable from "../../components/mymissiontable/MyMissionTable";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import api from "../../services/api";
import Loader from "../../components/loader/Loader";

export default function MyMission() {
  const [mission, setMission] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getMissions() {
    try {
      const response = await api.get("/mission");
      if (response.data.status) {
        setMission(response.data.data);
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

  useEffect(() => {
    getMissions();
  }, []);

  if (loading) {
    return <Loader text="Loading Missions..." />;
  }
  return <MyMissionTable mission={mission} />;
}
