import { FormProvider, useFormContext } from "react-hook-form";
import { Button, MenuItem } from "@mui/material";
import RHFTextField from "../hooks/components/form/RHFTextField";
import RHFRadioGroup from "../hooks/components/form/RHFRadioGroup";
import useSignupForm from "../hooks/useSignupForm";
import PhoneFields from "../hooks/components/form/PhoneFields";

/* ----------------- main component ----------------- */
export default function Signup({ setUserData }) {
  const {
    methods,
    handleSubmit,
    onSubmit,
    control,
    errors,
    phoneFields,
    removePhoneField,
    addPhoneField,
    selectedCountry,
    countryOptions,
    cityOptions,
    handleCountryChange,
  } = useSignupForm({ setUserData });

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto mt-10 flex flex-col gap-4">
        <h2>Sign Up</h2>

        <RHFTextField name="firstName" label="First Name" />
        <RHFTextField name="lastName" label="Last Name" />

        <RHFTextField name="hobby" label="Hobby" select>
          <MenuItem value="Reading">Reading</MenuItem>
          <MenuItem value="Gaming">Gaming</MenuItem>
          <MenuItem value="Sports">Sports</MenuItem>
        </RHFTextField>

        <div>
          <label>Gender:</label>
          <RHFRadioGroup
            name="gender"
            row
            options={[
              { value: "Male", label: "Male" },
              { value: "Female", label: "Female" },
            ]}
          />
        </div>

        <RHFTextField name="email" label="Email (Username)" />

        <PhoneFields
          control={control}
          errors={errors}
          phoneFields={phoneFields}
          removePhone={removePhoneField}
        />

        <Button type="button" onClick={addPhoneField} size="small">
          ADD PHONE
        </Button>
        <Button type="button" size="small" href="/phone-codes" style={{ alignSelf: "flex-start" }}>
          VIEW PHONE CODES
        </Button>

        {/* Country/City controlled via hook */}
        <RHFTextField
          name="country"
          label="Country"
          select
          onChange={(e) => handleCountryChange(e.target.value)}
        >
          {countryOptions.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </RHFTextField>

        {selectedCountry && (
          <RHFTextField name="city" label="City" select>
            {cityOptions.map((ct) => (
              <MenuItem key={ct} value={ct}>
                {ct}
              </MenuItem>
            ))}
          </RHFTextField>
        )}

        <PasswordFields />

        <Button type="submit" variant="contained" color="primary">
          SIGN UP
        </Button>
      </form>
    </FormProvider>
  );
}

function PasswordFields() {
  const { watch, setValue, trigger } = useFormContext();
  const show = watch("__showPwd") ?? false; // state nằm trong form để khỏi tạo state ngoài

  return (
    <>
      <RHFTextField
        name="password"
        label="Password"
        type={show ? "text" : "password"}
        onChange={() => {
          trigger("confirmPassword");
        }}
        InputProps={{
          endAdornment: (
            <Button size="small" style={{ minWidth: 0 }} onClick={() => setValue("__showPwd", !show)}>
              {show ? "Ẩn" : "Hiện"}
            </Button>
          ),
        }}
      />
      <RHFTextField
        name="confirmPassword"
        label="Confirm Password"
        type={show ? "text" : "password"}
        onChange={() => {
          trigger("confirmPassword");
        }}
        InputProps={{
          endAdornment: (
            <Button size="small" style={{ minWidth: 0 }} onClick={() => setValue("__showPwd", !show)}>
              {show ? "Ẩn" : "Hiện"}
            </Button>
          ),
        }}
      />
    </>
  );
}
