import LeaveCard from "../../components/leavecard/LeaveCard";
import api from "../../services/api";
import Swal from "sweetalert2";
import { useLeaveForm } from "../../hooks/useLeaveForm";

function Leave() {
  const { formData, setFormData, errors, handleChange, validate } =
    useLeaveForm({
      leave_type: "",
      start_date: "",
      end_date: "",
      reason: "",
    });

  async function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      const response = await api.post("/leave", formData);
      if (response.data.status) {
        Swal.fire({
          icon: "success",
          title: "Success",
          text: response.data.message,
        }).then(() => {
          setFormData({
            leave_type: "",
            start_date: "",
            end_date: "",
            reason: "",
          });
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
      buttonText="Submit Application"
      title="Apply for Leave"
    />
  );
}

export default Leave;
