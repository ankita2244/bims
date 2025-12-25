import React, { useState } from "react";

const Registration = () => {
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    studentName: "",
    fatherName: "",
    motherName: "",
    category: "",
    subCategory: "",
    sex: "",
    allotmentLetterNo: "",
    seatAllotmentDate: "",
    collegeRegNo: "",
    admissionDate: "",
    entranceType: "",
    permanentAddress: "",
    localAddress: "",
    studentEmail: "",
    studentMobile: "",
    guardianEmail: "",
    guardianMobile: "",
    tenthBoard: "",
    tenthSchool: "",
    tenthYear: "",
    tenthPercentage: "",
    twelfthBoard: "",
    twelfthSchool: "",
    twelfthYear: "",
    twelfthPercentage: "",
    password: "",
    confirmPassword: "",
  });

  const subCategoryOptions = {
    General: ["General (UR)", "EWS", "General - PWD"],
    OBC: ["OBC - NCL", "OBC - CL", "OBC - PWD"],
    "SC/ST": ["SC", "ST", "SC - PWD", "ST - PWD"],
  };

  const entranceTypes = [
    "NEET-UG",
    "NEET-PG",
    "INI-CET",
    "State Medical Entrance",
    "College Level Entrance",
    "Management Quota",
    "Other",
  ];

  const availableSubCategories = formData.category
    ? subCategoryOptions[formData.category]
    : [];

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "category") {
      setFormData({ ...formData, category: value, subCategory: "" });
      return;
    }
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    const requiredFields = [
      "studentName",
      "fatherName",
      "category",
      "sex",
      "studentEmail",
      "studentMobile",
      "entranceType",
      "tenthBoard",
      "tenthYear",
      "tenthPercentage",
      "twelfthBoard",
      "twelfthYear",
      "twelfthPercentage",
      "password",
      "confirmPassword",
    ];

    for (const field of requiredFields) {
      if (!formData[field]) {
        setMessage("⚠️ Please fill all required fields.");
        return;
      }
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("⚠️ Passwords do not match.");
      return;
    }

    setMessage("✅ Student registered successfully (frontend demo only).");
    console.log(formData);
  };

  const resetForm = () => {
    Object.keys(formData).forEach((key) => (formData[key] = ""));
    setFormData({ ...formData });
    setMessage("");
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ background: "linear-gradient(to right, #bbf7d0, #22c55e)" }}
    >
      <div className="card shadow-lg p-4 w-100" style={{ maxWidth: "1200px" }}>
        <h2 className="text-center fw-bold mb-4">
          Student Registration Form
        </h2>

        {message && (
          <div
            className={`alert text-center ${
              message.startsWith("✅") ? "alert-success" : "alert-danger"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Student Profile */}
          <h5 className="border-bottom pb-2 mb-3">Student Profile</h5>
          <div className="row g-3">
            <div className="col-md-6">
              <input className="form-control" placeholder="Student Name" name="studentName" value={formData.studentName} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <input className="form-control" placeholder="Father Name" name="fatherName" value={formData.fatherName} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <input className="form-control" placeholder="Mother Name" name="motherName" value={formData.motherName} onChange={handleChange} />
            </div>

            <div className="col-md-6">
              <select className="form-select" name="category" value={formData.category} onChange={handleChange}>
                <option value="">Select Category</option>
                <option>General</option>
                <option>OBC</option>
                <option>SC/ST</option>
              </select>
            </div>

            <div className="col-md-6">
              <select className="form-select" name="subCategory" value={formData.subCategory} onChange={handleChange} disabled={!formData.category}>
                <option value="">Select Sub Category</option>
                {availableSubCategories.map((sub) => (
                  <option key={sub}>{sub}</option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <select className="form-select" name="sex" value={formData.sex} onChange={handleChange}>
                <option value="">Select Sex</option>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          {/* Contact */}
          <h5 className="border-bottom pb-2 mt-4 mb-3">Contact Information</h5>
          <div className="row g-3">
            <div className="col-md-6">
              <input className="form-control" placeholder="Student Email" name="studentEmail" value={formData.studentEmail} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <input className="form-control" placeholder="Student Mobile" name="studentMobile" value={formData.studentMobile} onChange={handleChange} />
            </div>
          </div>

          {/* Education */}
          <h5 className="border-bottom pb-2 mt-4 mb-3">Education Details</h5>
          <div className="row g-3">
            <div className="col-md-6">
              <input className="form-control" placeholder="10th Board" name="tenthBoard" value={formData.tenthBoard} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <input className="form-control" placeholder="10th Percentage" name="tenthPercentage" value={formData.tenthPercentage} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <input className="form-control" placeholder="12th Board" name="twelfthBoard" value={formData.twelfthBoard} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <input className="form-control" placeholder="12th Percentage" name="twelfthPercentage" value={formData.twelfthPercentage} onChange={handleChange} />
            </div>
          </div>

          {/* Password */}
          <h5 className="border-bottom pb-2 mt-4 mb-3">Set Password</h5>
          <div className="row g-3">
            <div className="col-md-6">
              <input type="password" className="form-control" placeholder="Password" name="password" value={formData.password} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <input type="password" className="form-control" placeholder="Confirm Password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
            </div>
          </div>

          {/* Buttons */}
          <div className="text-center mt-4">
            <button className="btn btn-success px-5 me-3">Register</button>
            <button type="button" className="btn btn-outline-success px-5" onClick={resetForm}>
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;
