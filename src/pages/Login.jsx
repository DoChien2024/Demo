import { FormProvider } from "react-hook-form";
import { Button, ToggleButton, ToggleButtonGroup } from "@mui/material";
import RHFTextField from "../hooks/components/form/RHFTextField";
import useLoginForm from "../hooks/useLoginForm";

export default function Login({ setUserData }) {
  const {
    methods,
    handleSubmit,
    onSubmit,
    formState,
    method,
    onMethodChange,
    errorMsg,
    setErrorMsg,
    showPassword,
    toggleShowPassword,
    loggedLocal,
    token,
    apiUser,
    logout,
  } = useLoginForm({ setUserData });

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2>Login</h2>

        <ToggleButtonGroup
          color="primary"
          exclusive
          value={method}
          onChange={(_, v) => onMethodChange(v)}
          size="small"
          style={{ marginBottom: 12 }}
        >
          <ToggleButton value="local">Local</ToggleButton>
          <ToggleButton value="api">API</ToggleButton>
        </ToggleButtonGroup>

        {errorMsg && (
          <p style={{ color: "#d32f2f", marginTop: 4, marginBottom: 8 }}>{errorMsg}</p>
        )}

        {method === "local" ? (
          <>
            <RHFTextField name="email" label="Email" />
            <RHFTextField
              name="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              InputProps={{
                endAdornment: (
                  <Button onClick={toggleShowPassword} size="small" style={{ minWidth: 0 }}>
                    {showPassword ? "Ẩn" : "Hiện"}
                  </Button>
                ),
              }}
            />
            {loggedLocal && (
              <div style={{ marginTop: 10 }}>
                <span style={{ marginRight: 8 }}>
                  Đang đăng nhập Local {loggedLocal?.email ? `(${loggedLocal.email})` : ""}
                </span>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => {
                    localStorage.removeItem("loggedUser");
                    localStorage.setItem("authMode", "local");
                    setUserData?.(null);
                    setErrorMsg("");
                    window.dispatchEvent(new Event("auth-changed"));
                    // keep user on login, reset form
                    methods.reset({ email: "", password: "" });
                  }}
                >
                  Logout Local
                </Button>
              </div>
            )}
          </>
        ) : (
          <>
            <RHFTextField name="username" label="Username or Email" disabled={formState.isSubmitting} />
            <RHFTextField
              name="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              disabled={formState.isSubmitting}
              InputProps={{
                endAdornment: (
                  <Button onClick={toggleShowPassword} size="small" style={{ minWidth: 0 }} disabled={formState.isSubmitting}>
                    {showPassword ? "Ẩn" : "Hiện"}
                  </Button>
                ),
              }}
            />
            {token && (
              <div style={{ marginTop: 10 }}>
                <span style={{ marginRight: 8 }}>Đang đăng nhập API {apiUser?.username ? `(${apiUser.username})` : ""}</span>
                <Button variant="outlined" size="small" onClick={() => {
                  logout();
                  localStorage.setItem("authMode", "api");
                  setErrorMsg("");
                  methods.reset({ username: "", password: "" });
                }}>
                  Logout API
                </Button>
              </div>
            )}
          </>
        )}

        <Button type="submit" variant="contained" color="primary" disabled={formState.isSubmitting}>
          {formState.isSubmitting ? "LOGGING IN..." : "LOGIN"}
        </Button>
      </form>
    </FormProvider>
  );
}
