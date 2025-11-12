import LayoutWithSidebar from "../components/LayoutWithSidebar";

import { getLoggedUser, getApiUser } from "../utils/authHelpers";

export default function About() {
  const userData = getLoggedUser();
  const apiUser = getApiUser();
  
  const content = (
    <div className="page-container text-center">
      <h2 className="page-title">About Us</h2>
      <p>This is a demo project using React + MUI + React Hook Form.</p>
      <p>Created by Chiến Đỗ.</p>
    </div>
  );

  return (userData || apiUser) ? <LayoutWithSidebar>{content}</LayoutWithSidebar> : content;
}
