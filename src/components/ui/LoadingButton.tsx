import React from "react";
import { Button, CircularProgress, type ButtonProps } from "@mui/material";

interface LoadingButtonProps extends Omit<ButtonProps, "loading"> {
  loading?: boolean;
  loadingText?: string;
  children: React.ReactNode;
}

const LoadingButton: React.FC<LoadingButtonProps> = ({
  loading = false,
  loadingText = "Loading...",
  children,
  disabled,
  ...buttonProps
}) => {
  return (
    <Button
      {...buttonProps}
      disabled={loading || disabled}
      sx={{
        borderRadius: "0.5rem",
        textTransform: "none",
        fontWeight: 600,
        py: 1.5,
        boxShadow: "0 4px 14px 0 rgba(59, 130, 246, 0.3)",
        "&:hover": {
          boxShadow: "0 6px 20px 0 rgba(59, 130, 246, 0.4)",
        },
        ...buttonProps.sx,
      }}
      startIcon={
        loading ? (
          <CircularProgress size={20} color="inherit" />
        ) : (
          buttonProps.startIcon
        )
      }
    >
      {loading ? loadingText : children}
    </Button>
  );
};

export default LoadingButton;
