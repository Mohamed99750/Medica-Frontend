import { TextField, type TextFieldProps } from "@mui/material";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

interface FormInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
  multiline?: boolean;
  rows?: number;
  textFieldProps?: Partial<TextFieldProps>;
}

const FormInput = <T extends FieldValues>({
  name,
  control,
  label,
  type = "text",
  placeholder,
  required = false,
  className = "",
  multiline = false,
  rows,
  textFieldProps,
}: FormInputProps<T>) => {
  return (
    <div className={`w-full ${className}`}>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <TextField
            {...field}
            label={label}
            type={type}
            placeholder={placeholder}
            required={required}
            multiline={multiline}
            rows={rows}
            fullWidth
            variant="outlined"
            error={!!error}
            helperText={error?.message}
            className="bg-white rounded-lg"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "0.5rem",
                "&:hover fieldset": {
                  borderColor: "#3b82f6",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#3b82f6",
                },
              },
              "& .MuiInputLabel-root.Mui-focused": {
                color: "#3b82f6",
              },
            }}
            {...textFieldProps}
          />
        )}
      />
    </div>
  );
};

export default FormInput;
