import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Container, Paper, Typography, Box, Stack, Link } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import { loginAction } from "../../store/auth/auth.action";
import type { LoginDto } from "../../types/auth.types";
import FormInput from "../../components/form/FormInput";
import PasswordInput from "../../components/form/PasswordInput";
import LoadingButton from "../../components/ui/LoadingButton";
import Toast from "../../components/ui/Toast";
import { authSlice } from "../../store/auth/auth.reducer";

const loginSchema = yup.object().shape({
  email: yup
    .string()
    .required("Email is required")
    .email("Please enter a valid email address"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

const Login: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { loading, message, alertType, apiName } = useSelector(
    (state: RootState) => state.auth
  );

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<LoginDto>({
    resolver: yupResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginDto) => {
    try {
      const result = await dispatch(loginAction(data));
      if (loginAction.fulfilled.match(result)) {
        const user = result.payload?.user;
        if (user?.role === "Provider") {
          navigate("/dashboard");
        } else if (user?.role === "Patient") {
          navigate("/home");
        }
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const isLoading = loading === "login";

  useEffect(() => {
    if (message && alertType && apiName === "login") {
      if (alertType === "success") {
        Toast.success(message);
      } else if (alertType === "error") {
        Toast.error(message);
      }
      dispatch(authSlice.actions.clearMessage());
    }
  }, [message, alertType, dispatch, apiName]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
      <Container maxWidth="sm">
        <Box className="flex flex-col items-center justify-center min-h-screen">
          <Box className="text-center mb-8">
            <Typography
              variant="h3"
              className="font-bold text-gray-900 mb-2"
              sx={{ fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" } }}
            >
              Welcome Back
            </Typography>
            <Typography
              variant="h6"
              className="text-gray-600"
              sx={{ fontSize: { xs: "1rem", sm: "1.25rem" } }}
            >
              Sign in to your account
            </Typography>
          </Box>

          <Paper
            elevation={24}
            className="w-full max-w-md p-8 rounded-2xl bg-white/80 backdrop-blur-sm"
            sx={{
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Stack spacing={3}>
                <FormInput
                  name="email"
                  control={control}
                  label="Email Address"
                  type="email"
                  placeholder="Enter your email address"
                  required
                />

                <PasswordInput
                  name="password"
                  control={control}
                  label="Password"
                  placeholder="Enter your password"
                  required
                />
              </Stack>

              <Box className="pt-6">
                <LoadingButton
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  loading={isLoading}
                  loadingText="loging In..."
                  disabled={!isValid}
                  sx={{
                    backgroundColor: "#3b82f6",
                    "&:hover": {
                      backgroundColor: "#2563eb",
                    },
                  }}
                >
                  Sign In
                </LoadingButton>
              </Box>

              <Box className="text-center pt-2">
                <Link
                  href="#"
                  className="text-sm text-blue-600 hover:text-blue-500 transition-colors"
                  sx={{ textDecoration: "none" }}
                >
                  Forgot your password?
                </Link>
              </Box>

              <Box className="text-center pt-4">
                <Typography variant="body2" className="text-gray-600">
                  Don't have an account?{" "}
                  <Link
                    component={RouterLink}
                    to="/signup"
                    className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                    sx={{ textDecoration: "none" }}
                  >
                    Sign up here
                  </Link>
                </Typography>
              </Box>
            </form>
          </Paper>

          <Box className="mt-8 text-center">
            <Typography variant="body2" className="text-gray-500">
              Secure login protected by industry-standard encryption
            </Typography>
          </Box>
        </Box>
      </Container>
    </div>
  );
};

export default Login;
