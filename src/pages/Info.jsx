import useAuth from "../hooks/useAuth";
import { getLoggedUser } from "../utils/authHelpers";

export default function Info({ userData }) {
  const { apiUser } = useAuth();
  const localUser = userData ?? getLoggedUser();
  const data = apiUser || localUser || {};

  return (
    <>
      <div className="page-container">
        <h2 className="page-title">User Info</h2>
        <ul className="info-list">
          {Object.entries(data).map(([key, val]) => (
            <li key={key}>
              <strong>{key}:</strong> {String(val)}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
