import { Controller, useFormContext } from "react-hook-form";
import { TextField } from "@mui/material";

export default function RHFTextField({ name, label, type, onChange, ...rest }) {
  const { control, formState: { errors } } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const handleChange = (e) => {
          field.onChange(e);
          if (onChange) onChange(e);
        };
        return (
          <TextField
            {...field}
            {...rest}
            label={label}
            type={type}
            error={!!errors?.[name]}
            helperText={errors?.[name]?.message}
            onChange={handleChange}
          />
        );
      }}
    />
  );
}
