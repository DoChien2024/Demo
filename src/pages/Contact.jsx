import LayoutWithSidebar from "../components/LayoutWithSidebar";
import { useState } from "react";
import { TextField, Button } from "@mui/material";

export default function Contact() {
  const userData = JSON.parse(localStorage.getItem("loggedUser"));
  const apiUser = JSON.parse(localStorage.getItem("apiUser") || "null");
  
  function StateValidatedForm() {
    const [values, setValues] = useState({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const emailRegex = /^\S+@\S+$/i;

    const validate = () => {
      const e = {};
      if (!values.name.trim()) e.name = "Name is required";
      else if (values.name.trim().length < 2) e.name = "At least 2 characters";
      if (!values.email.trim()) e.email = "Email is required";
      else if (!emailRegex.test(values.email)) e.email = "Invalid email format";
      if (!values.message.trim()) e.message = "Message is required";
      setErrors(e);
      return Object.keys(e).length === 0;
    };

    const handleChange = (field) => (e) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
      if (submitted) {
        // live-validate only after first submit
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      setSubmitted(true);
      if (!validate()) return;
      alert("Thanks! We'll get back to you soon.");
      setValues({ name: "", email: "", message: "" });
      setErrors({});
      setSubmitted(false);
    };

    return (
      <form onSubmit={handleSubmit}>
        <h3>Quick Contact</h3>
        <TextField
          label="Name"
          value={values.name}
          onChange={handleChange("name")}
          error={!!errors.name}
          helperText={errors.name}
        />
        <TextField
          label="Email"
          value={values.email}
          onChange={handleChange("email")}
          error={!!errors.email}
          helperText={errors.email}
        />
        <TextField
          label="Message"
          value={values.message}
          onChange={handleChange("message")}
          error={!!errors.message}
          helperText={errors.message}
          multiline
          minRows={3}
        />
        <Button type="submit" variant="contained" color="primary">Send</Button>
      </form>
    );
  }

  const content = (
    <div className="page-container text-center">
      <h2 className="page-title">Contact Page</h2>
      <a href="#">Email: chiendo2024@gmail.com</a>
      <a href="#">Phone: 0389387955</a>
      <a href="#">Address: HCM City </a>
      <StateValidatedForm />
    </div>
  );

  return (userData || apiUser) ? <LayoutWithSidebar>{content}</LayoutWithSidebar> : content;
}
