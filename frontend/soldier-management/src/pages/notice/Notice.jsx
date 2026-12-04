import NoticeCard from "../../components/noticecard/NoticeCard";
import { useState, useEffect } from "react";
import api from "../../services/api";
import Swal from "sweetalert2";
import Loader from "../../components/loader/Loader";

function Notice() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function getNotices() {
      try {
        const response = await api.get("/notice");
        if (response.data.status) {
          setNotices(response.data.data);
        } 
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Network Error",
          text: error.response?.data?.message || "Something went wrong. Please try again.",
        });
      } finally {
        setLoading(false);
      }
    }
    getNotices();
  }, []);

  if (loading) {
    return <Loader text="Loading Notices..." />;
  }

  return (
    <>
      <NoticeCard notices={notices}/>
    </>
  );
}

export default Notice;
