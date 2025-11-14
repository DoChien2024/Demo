import { Controller } from "react-hook-form";
import { TextField, MenuItem, Select, InputAdornment, Button } from "@mui/material";
import phoneCodes from "../../../assets/phoneCodes";

export default function PhoneFields({ control, errors, phoneFields, removePhone }) {
  return phoneFields.map((f, idx) => (
    <div key={f.id} className="flex items-start gap-3">
      <Controller
        name={`phones.${idx}.number`}
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label={`Phone Number ${idx + 1}`}
            fullWidth
            type="number"
            error={!!errors?.phones?.[idx]?.number}
            helperText={errors?.phones?.[idx]?.number?.message}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Controller
                    name={`phones.${idx}.code`}
                    control={control}
                    render={({ field }) => (
                      <Select variant="standard" {...field} sx={{ minWidth: 96 }}>
                        {phoneCodes.map(({ code, country }) => (
                          <MenuItem key={code} value={code}>
                            {country} ({code})
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                </InputAdornment>
              ),
            }}
            inputProps={{ inputMode: "numeric", pattern: "[0-9]*", min: 0 }}
          />
        )}
      />
      {phoneFields.length > 1 && (
        <Button color="secondary" onClick={() => removePhone(idx)}>
          DELETE
        </Button>
      )}
    </div>
  ));
}

// Bỏ <> vì chỉ cần map trả về mảng phần tử.

// Dùng destructuring { code, country } trong map.

// Bỏ type="button" mặc định (Button đã là button type).