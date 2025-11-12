import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import useAuth from "./useAuth";

const emailRegex = /^\S+@\S+$/i;
const AUTH_MODE_KEY = "authMode"; // 'local' | 'api'

export default function useLoginForm({ setUserData }) {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [method, setMethod] = useState(() => localStorage.getItem(AUTH_MODE_KEY) || "local");

  const { loginApi, token, apiUser, logout } = useAuth();

  const loggedLocal = useMemo(() => {
    try { return JSON.parse(localStorage.getItem("loggedUser") || "null"); } catch { return null; }
  }, []);

  const schemaLocal = useMemo(() => yup.object({
    email: yup.string().required("Email is required").matches(emailRegex, "Invalid email format"),
    password: yup.string().required("Please enter password").min(6, "At least 6 characters"),
  }), []);

  const schemaApi = useMemo(() => yup.object({
    username: yup.string().required("Username is required"),
    password: yup.string().required("Please enter password"),
  }), []);

  const methods = useForm({
    resolver: yupResolver(method === "local" ? schemaLocal : schemaApi),
    mode: "onSubmit",
  });

  const { handleSubmit, reset, formState } = methods;

  const onMethodChange = (v) => {
    if (!v) return;
    setMethod(v);
    localStorage.setItem(AUTH_MODE_KEY, v);
    reset({});
    setErrorMsg("");
  };

  const toggleShowPassword = () => setShowPassword((prev) => !prev);

  const onSubmit = async (data) => {
    if (method === "local") {
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const found = users.find(
        (u) => u.email?.toLowerCase?.() === data.email?.toLowerCase?.() && u.password === data.password
      );

      if (!found) {
        setErrorMsg("Invalid email or password!");
        reset({ password: "" });
        return;
      }

      localStorage.setItem(AUTH_MODE_KEY, "local");
      localStorage.setItem("loggedUser", JSON.stringify(found));
      setUserData?.(found);
      setErrorMsg("");
      navigate("/dashboard");
      return;
    }

    try {
      setErrorMsg("");
      const user = await loginApi(data.username, data.password);
      localStorage.setItem(AUTH_MODE_KEY, "api");
      
      // Save API user info to localStorage like local login
      if (user) {
        const userData = {
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          email: user.email || "",
        };
        localStorage.setItem("loggedUser", JSON.stringify(userData));
        setUserData?.(userData);
      }
      
      navigate("/dashboard");
    } catch (e) {
      setErrorMsg(e.message || "Login failed");
    }
  };

  return {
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
  };
}
