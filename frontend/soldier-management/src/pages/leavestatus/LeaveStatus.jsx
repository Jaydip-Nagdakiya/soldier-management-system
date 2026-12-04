import React from "react";
import LeaveStatusTable from "../../components/leavestatustable/LeaveStatusTable";
import { useState, useEffect } from "react";
import api from "../../services/api";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/loader/Loader";

export default function LeaveStatus() {
  const [leave, setLeave] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  function handleDelete(id) {
    Swal.fire({
      icon: "warning",
      text: "This Leave Application will be permanently deleted!",
      title: "Are you sure?",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await api.delete(`/leave/${id}`);
          if (response.data.status) {
            Swal.fire("Deleted!", response.data.message, "success");
            getLeaveStatus();
          }
        } catch (error) {
          Swal.fire(
            "Error!",
            error.response?.data?.message || "Something went wrong.",
            "error",
          );
        }
      }
    });
  }

  async function getLeaveStatus() {
    try {
      const response = await api.get("/leave");
      if (response.data.status) {
        setLeave(response.data.data);
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Network Error",
        text:
          error.response?.data?.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(id) {
    navigate(`/edit-leave/${id}`);
  }

  useEffect(() => {
    getLeaveStatus();
  }, []);

  if (loading) {
    return <Loader text="Loading Leave Status..." />;
  }
  return (
    <div>
      <LeaveStatusTable
        leave={leave}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />
    </div>
  );
}
