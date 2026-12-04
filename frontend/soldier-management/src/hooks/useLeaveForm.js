import { useState } from "react";

export function useLeaveForm(initialData) {
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function validate() {
    const today = new Date().toISOString().split("T")[0];
    let newErrors = {};

    if (formData.leave_type.trim() === "") {
      newErrors.leave_type = "Plese Enter Leave Type";
    }
    if (formData.start_date === "") {
      newErrors.start_date = "Plese select start date";
    }
    if (formData.end_date === "") {
      newErrors.end_date = "Plese select end date";
    }
    if (formData.reason.trim() === "") {
      newErrors.reason = "Plese enter reason";
    }   
    if (formData.start_date > formData.end_date) {
      newErrors.start_date = "Start date cannot be later than end date.";
    }
    if (formData.start_date < today) {
      newErrors.start_date = "Start date cannot be earlier than today.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  return { formData, setFormData, errors, handleChange, validate };
}