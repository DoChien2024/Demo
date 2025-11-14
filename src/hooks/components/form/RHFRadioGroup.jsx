import { Controller, useFormContext } from "react-hook-form";
import { RadioGroup, FormControlLabel, Radio } from "@mui/material";

export default function RHFRadioGroup({ name, options = [], row = false }) {
  const { control, formState: { errors } } = useFormContext();
  const err = errors?.[name]?.message;
  return (
    <div>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <RadioGroup
            row={row}
            value={field.value || ""}
            onChange={(e) => field.onChange(e.target.value)}
         >
            {options.map((opt) => (
              <FormControlLabel key={opt.value} value={opt.value} control={<Radio />} label={opt.label} />
            ))}
          </RadioGroup>
        )}
      />
      {err ? <p className="text-red-500 text-sm mt-1">{err}</p> : null}
    </div>
  );
}
