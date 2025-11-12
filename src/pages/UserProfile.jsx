import { TextField, MenuItem, RadioGroup, FormControlLabel, Radio, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { getLoggedUser } from "../utils/authHelpers";

const countries = {
  Vietnam: ["Hanoi", "HCM", "Da Nang"],
  USA: ["New York", "Los Angeles", "Chicago"],
};

export default function UserProfile({ userData }) {
  const profile = userData ?? getLoggedUser() ?? {};
  const ReadOnlyField = ({ label, value, type, select = false, children, InputProps, ...rest }) => (
    <TextField
      label={label}
      value={value}
      type={type}
      select={select}
      InputProps={{ ...(InputProps || {}), readOnly: true }}
      disabled
      {...rest}
    >
      {children}
    </TextField>
  );
  return (
    <>
      <form className="form-container">
        <h2>User Profile</h2>
        {!profile?.email && (
          <div style={{
            background: "#fff3cd",
            border: "1px solid #ffeeba",
            color: "#856404",
            padding: 8,
            borderRadius: 4,
            marginBottom: 12,
          }}>
            Chưa có thông tin từ Signup.
            {" "}
            <Link to="/signup" style={{ fontWeight: 600 }}>(Signup)</Link>
            {" "}
            để hiển thị.
          </div>
        )}

      <ReadOnlyField label="First Name" value={profile?.firstName || ""} />

      <ReadOnlyField label="Last Name" value={profile?.lastName || ""} />

      <ReadOnlyField select label="Hobby" value={profile?.hobby || ""}>
        <MenuItem value="Reading">Reading</MenuItem>
        <MenuItem value="Gaming">Gaming</MenuItem>
        <MenuItem value="Sports">Sports</MenuItem>
      </ReadOnlyField>

      <div>
        <label>Gender:</label>
        <RadioGroup row value={profile?.gender || ""}>
          <FormControlLabel value="Male" control={<Radio disabled />} label="Male" />
          <FormControlLabel value="Female" control={<Radio disabled />} label="Female" />
        </RadioGroup>
      </div>

      <ReadOnlyField label="Email (Username)" value={profile?.email || ""} />

      {Array.isArray(profile?.phones) && profile.phones.length > 0 ? (
        profile.phones.map((p, i) => (
          <ReadOnlyField key={i} label={`Phone Number ${i + 1}`} value={p || ""} />
        ))
      ) : (
        <ReadOnlyField label="Phone Number" value={profile?.phone || ""} />
      )}

      <ReadOnlyField select label="Country" value={profile?.country || ""}>
        {Object.keys(countries).map((c) => (
          <MenuItem key={c} value={c}>
            {c}
          </MenuItem>
        ))}
      </ReadOnlyField>

      {profile?.city && (
        <ReadOnlyField select label="City" value={profile?.city || ""}>
          {(countries[profile?.country] || []).map((ct) => (
            <MenuItem key={ct} value={ct}>
              {ct}
            </MenuItem>
          ))}
        </ReadOnlyField>
      )}

  <ReadOnlyField label="Password" type="text" value={profile?.password || ""} />

  <ReadOnlyField label="Confirm Password" type="text" value={profile?.confirmPassword || ""} />

        <Button variant="contained" color="primary" disabled>
          VIEW ONLY
        </Button>
      </form>
    </>
  );
}
