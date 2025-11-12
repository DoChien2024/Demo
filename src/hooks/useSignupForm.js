import { useMemo, useCallback } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import {
  DEFAULT_PHONE,
  normalizePhones,
  formatPhonesForStorage,
  getLoggedUser,
  registerUser,
} from "../utils/authHelpers";

const COUNTRIES = {
  Vietnam: ["Hanoi", "HCM", "Da Nang"],
  USA: ["New York", "Los Angeles", "Chicago"],
};

const COUNTRY_OPTIONS = Object.keys(COUNTRIES);

const EMAIL_REGEX = /^\S+@\S+$/i;

const signupSchema = yup.object({
  firstName: yup.string().required("First name is required").trim(),
  lastName: yup.string().required("Last name is required").trim(),
  hobby: yup.string().required("Hobby is required"),
  gender: yup.string().required("Gender is required"),
  email: yup
    .string()
    .required("Email is required")
    .matches(EMAIL_REGEX, "Invalid email format")
    .trim()
    .lowercase(),
  phones: yup
    .array()
    .of(
      yup.object({
        code: yup.string().required("Country code is required"),
        number: yup.string().required("Phone number is required"),
      })
    )
    .min(1, "Add at least one phone number"),
  country: yup.string().required("Country is required"),
  city: yup.string().when("country", {
    is: (country) => !!country,
    then: (schema) => schema.required("City is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  password: yup
    .string()
    .required("Please enter password")
    .min(6, "Password must be at least 6 characters"),
  confirmPassword: yup
    .string()
    .required("Please confirm password")
    .oneOf([yup.ref("password")], "Passwords do not match"),
});

/* ==================== HOOK ==================== */

/**
 * Custom hook for signup form management
 */
export default function useSignupForm({ setUserData }) {
  const navigate = useNavigate();
  const loggedUser = getLoggedUser();

  // Initialize form with react-hook-form
  const methods = useForm({
    resolver: yupResolver(signupSchema),
    mode: "onSubmit",
    defaultValues: {
      firstName: loggedUser?.firstName ?? "",
      lastName: loggedUser?.lastName ?? "",
      hobby: loggedUser?.hobby ?? "",
      gender: loggedUser?.gender ?? "",
      email: loggedUser?.email ?? "",
      phones: normalizePhones(loggedUser?.phones),
      country: loggedUser?.country ?? "",
      city: loggedUser?.city ?? "",
      password: "",
      confirmPassword: "",
    },
  });

  const { control, watch, setValue, formState: { errors }, handleSubmit, reset } = methods;

  // Phone fields management
  const { fields: phoneFields, append, remove } = useFieldArray({
    control,
    name: "phones",
  });

  // Watch country for city dropdown dependency
  const selectedCountry = watch("country");

  // Memoized options
  const cityOptions = useMemo(
    () => (selectedCountry ? COUNTRIES[selectedCountry] || [] : []),
    [selectedCountry]
  );
  const countryOptions = useMemo(() => COUNTRY_OPTIONS, []);

  // Handle country change and reset city
  const handleCountryChange = useCallback(
    (value) => {
      setValue("country", value, { shouldValidate: true });
      setValue("city", "", { shouldValidate: false });
    },
    [setValue]
  );

  // Phone field handlers
  const addPhoneField = useCallback(() => {
    append(DEFAULT_PHONE);
  }, [append]);

  const removePhoneField = useCallback(
    (index) => {
      if (phoneFields.length > 1) {
        remove(index);
      }
    },
    [remove, phoneFields.length]
  );

  // Form submission handler
  const onSubmit = useCallback(
    (formData) => {
      // Format phones for storage
      const formattedPhones = formatPhonesForStorage(formData.phones);

      // Prepare user data
      const userData = {
        ...formData,
        phones: formattedPhones,
        phone: formattedPhones[0] || "", // Keep backward compatibility
      };

      // Attempt to register user
      const success = registerUser(userData);

      if (!success) {
        // User already exists
        reset({
          ...formData,
          email: "",
          password: "",
          confirmPassword: "",
        });
        alert("⚠️ User already exists. Please use another email.");
        return;
      }

      // Registration successful
      setUserData?.(userData);
      navigate("/dashboard");
    },
    [reset, setUserData, navigate]
  );

  // Return all necessary form methods and data
  return {
    methods,
    control,
    errors,
    handleSubmit,
    onSubmit,
    phoneFields,
    removePhoneField,
    addPhoneField,
    selectedCountry,
    cityOptions,
    countryOptions,
    handleCountryChange,
  };
}
