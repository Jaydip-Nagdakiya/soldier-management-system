import React from "react";
import api from "../../services/api";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import LeaveCard from "../../components/leavecard/LeaveCard";
import { useNavigate, useParams } from "react-router-dom";
import { useLeaveForm } from "../../hooks/useLeaveForm";

export default function EditLeave() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { formData, setFormData, errors, handleChange, validate } =
    useLeaveForm({
      leave_type: "",
      start_date: "",
      end_date: "",
      reason: "",
    });

  async function getLeave() {
    try {
      const response = await api.get(`/leave/${id}`);
      if (response.data.status) {
        setFormData(response.data.data);
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Network Error",
        text:
          error.response?.data?.message ||
          "Something went wrong. Please try again.",
      });
    }
  }

  useEffect(() => {
    getLeave();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) {
      return;
    }
    try {
      const response = await api.put(`/leave/${id}`, { ...formData });
      if (response.data.status) {
        Swal.fire({
          icon: "success",
          title: "Success",
          text: response.data.message,
        }).then(() => {
          navigate("/leave-status");
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: error.response?.data?.message || "Something went wrong.",
      });
    }
  }
  return (
    <LeaveCard
      formData={formData}
      setFormData={setFormData}
      handleChange={handleChange}
      errors={errors}
      handleSubmit={handleSubmit}
      buttonText="Update Leave"
      title="Edit Leave"
    />
  );
}
