import LayoutWithSidebar from "../components/LayoutWithSidebar";

export default function About() {
  const userData = JSON.parse(localStorage.getItem("loggedUser"));
  const apiUser = JSON.parse(localStorage.getItem("apiUser") || "null");
  
  const content = (
    <div className="page-container text-center">
      <h2 className="page-title">About Us</h2>
      <p>This is a demo project using React + MUI + React Hook Form.</p>
      <p>Created by Chiến Đỗ.</p>
    </div>
  );

  return (userData || apiUser) ? <LayoutWithSidebar>{content}</LayoutWithSidebar> : content;
}
