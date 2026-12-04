import MypostingTable from "../../components/mypostingtable/MypostingTable";
import { useEffect, useState } from "react";
import api from "../../services/api";
import Swal from "sweetalert2";
import Loader from "../../components/loader/Loader";

export default function Posting() {
  const [postings, setPostings] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getPostings() {
    try {
      const response = await api.get("/posting");
      if (response.data.status) {
        setPostings(response.data.data);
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
    getPostings();
  }, []);
  if (loading) {
    return <Loader text="Loading Postings..." />;
  }

  return <MypostingTable postings={postings} />;
}
