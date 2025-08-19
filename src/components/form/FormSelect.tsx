import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  type SelectProps,
} from "@mui/material";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

interface Option {
  value: string;
  label: string;
}

interface FormSelectProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  options: Option[];
  required?: boolean;
  className?: string;
  selectProps?: Partial<SelectProps>;
}

const FormSelect = <T extends FieldValues>({
  name,
  control,
  label,
  options,
  required = false,
  className = "",
  selectProps,
}: FormSelectProps<T>) => {
  return (
    <div className={`w-full ${className}`}>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <FormControl fullWidth error={!!error}>
            <InputLabel
              id={`${name}-label`}
              sx={{
                "&.Mui-focused": {
                  color: "#3b82f6",
                },
              }}
            >
              {label}
            </InputLabel>
            <Select
              {...field}
              labelId={`${name}-label`}
              label={label}
              required={required}
              sx={{
                borderRadius: "0.5rem",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderRadius: "0.5rem",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#3b82f6",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#3b82f6",
                },
              }}
              {...selectProps}
            >
              {options.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
            {error && <FormHelperText>{error.message}</FormHelperText>}
          </FormControl>
        )}
      />
    </div>
  );
};

export default FormSelect;
