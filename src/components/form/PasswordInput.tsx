import { useState } from "react";
import {
  TextField,
  InputAdornment,
  IconButton,
  type TextFieldProps,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

interface PasswordInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
  textFieldProps?: Partial<TextFieldProps>;
}

const PasswordInput = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  required = false,
  className = "",
  textFieldProps,
}: PasswordInputProps<T>) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className={`w-full ${className}`}>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <TextField
            {...field}
            label={label}
            type={showPassword ? "text" : "password"}
            placeholder={placeholder}
            required={required}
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
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    edge="end"
                    size="small"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            {...textFieldProps}
          />
        )}
      />
    </div>
  );
};

export default PasswordInput;
