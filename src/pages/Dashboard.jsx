import { useEffect, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Button } from "@mui/material";
import RHFTextField from "../hooks/components/form/RHFTextField";
import useAuth from "../hooks/useAuth";
import { getLoggedUser } from "../utils/authHelpers";

export default function Dashboard({ userData, setUserData }) {
  // Fallback to localStorage if prop is missing (e.g., on page refresh)
  const initial = userData ?? getLoggedUser() ?? {};
  const { token, fetchCurrentUser } = useAuth();
  const [helloName, setHelloName] = useState("");

  // Minimal schema to keep dashboard maintainable (email validated)
  const schema = yup.object({
    firstName: yup.string().trim().optional(),
    lastName: yup.string().trim().optional(),
    email: yup.string().email("Invalid email format").required("Email is required"),
  });

  const methods = useForm({
    defaultValues: initial,
    resolver: yupResolver(schema),
    mode: "onSubmit",
  });
  const { handleSubmit } = methods;

  const onSubmit = (data) => {
    setUserData(data);
    localStorage.setItem("loggedUser", JSON.stringify(data));
    alert("Updated successfully!");
  };

  useEffect(() => {
    const name = [initial?.firstName, initial?.lastName].filter(Boolean).join(" ");
    if (name) setHelloName(name);
  }, [initial?.firstName, initial?.lastName]);

  useEffect(() => {
    if (token) {
      fetchCurrentUser()
        .then((me) => setHelloName(me?.username || me?.firstName || ""))
        .catch(() => {});
    }
  }, [token, fetchCurrentUser]);

  return (
    <>
      <h2 className="page-title">Dashboard {helloName ? `- Hello, ${helloName}` : ""}</h2>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-md flex flex-col gap-4">
          <RHFTextField name="firstName" label="First Name" />
          <RHFTextField name="lastName" label="Last Name" />
          <RHFTextField name="email" label="Email" />
          <Button type="submit" variant="contained" color="primary">
            Update
          </Button>
        </form>
      </FormProvider>
    </>
  );
}
