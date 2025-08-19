import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Container, Paper, Typography, Box, Stack, Link } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import { signUpAction } from "../../store/auth/auth.action";
import type { SignupDto } from "../../types/auth.types";
import FormInput from "../../components/form/FormInput";
import PasswordInput from "../../components/form/PasswordInput";
import LoadingButton from "../../components/ui/LoadingButton";
import RoleCard from "../../components/ui/RoleCard";
import Toast from "../../components/ui/Toast";
import { authSlice } from "../../store/auth/auth.reducer";

const signupSchema = yup.object().shape({
  name: yup
    .string()
    .required("Full name is required")
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cannot exceed 50 characters"),
  email: yup
    .string()
    .required("Email is required")
    .email("Please enter a valid email address"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    ),
  confirmPassword: yup
    .string()
    .required("Please confirm your password")
    .oneOf([yup.ref("password")], "Passwords must match"),
  role: yup
    .string()
    .required("Please select your role")
    .oneOf(["Patient", "Provider"], "Invalid role selected"),
});

type SignupFormData = SignupDto & {
  confirmPassword: string;
};

const SignUp: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { loading, message, alertType, apiName } = useSelector(
    (state: RootState) => state.auth
  );

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<SignupFormData>({
    resolver: yupResolver(signupSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "",
    },
  });

  const watchedRole = watch("role");

  const handleRoleSelect = (role: "Patient" | "Provider") => {
    setValue("role", role, { shouldValidate: true });
  };

  const onSubmit = async (data: SignupFormData) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirmPassword, ...signupData } = data;

    try {
      const result = await dispatch(signUpAction(signupData));
      if (signUpAction.fulfilled.match(result)) {
        const user = result.payload?.user;
        if (user?.role === "Provider") {
          navigate("/dashboard");
        } else if (user?.role === "Patient") {
          navigate("/home");
        }
      }
    } catch (error) {
      console.error("Signup failed:", error);
    }
  };

  const isLoading = loading === "signup";

  useEffect(() => {
    if (message && alertType && apiName === "signup") {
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
      <Container maxWidth="md">
        <Box className="flex flex-col items-center justify-center min-h-screen">
          <Box className="text-center mb-8">
            <Typography
              variant="h3"
              className="font-bold text-gray-900 mb-2"
              sx={{ fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" } }}
            >
              Join Medica
            </Typography>
            <Typography
              variant="h6"
              className="text-gray-600"
              sx={{ fontSize: { xs: "1rem", sm: "1.25rem" } }}
            >
              Create your account to get started
            </Typography>
          </Box>

          <Paper
            elevation={24}
            className="w-full max-w-4xl p-8 rounded-2xl bg-white/80 backdrop-blur-sm"
            sx={{
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Box className="mb-8">
                <Typography
                  variant="h6"
                  className="text-gray-900 font-semibold mb-4 text-center"
                >
                  Choose Your Role
                </Typography>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={3}
                  sx={{ width: "100%" }}
                >
                  <Box sx={{ flex: 1 }}>
                    <RoleCard
                      role="Patient"
                      selected={watchedRole === "Patient"}
                      onClick={() => handleRoleSelect("Patient")}
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <RoleCard
                      role="Provider"
                      selected={watchedRole === "Provider"}
                      onClick={() => handleRoleSelect("Provider")}
                    />
                  </Box>
                </Stack>
                {errors.role && (
                  <Typography
                    color="error"
                    variant="body2"
                    className="mt-2 text-center"
                  >
                    {errors.role.message}
                  </Typography>
                )}
              </Box>

              <Stack spacing={3}>
                <FormInput
                  name="name"
                  control={control}
                  label="Full Name"
                  placeholder="Enter your full name"
                  required
                />

                <FormInput
                  name="email"
                  control={control}
                  label="Email Address"
                  type="email"
                  placeholder="Enter your email address"
                  required
                />

                <Stack direction={{ xs: "column", sm: "row" }} spacing={3}>
                  <PasswordInput
                    name="password"
                    control={control}
                    label="Password"
                    placeholder="Create a strong password"
                    required
                  />

                  <PasswordInput
                    name="confirmPassword"
                    control={control}
                    label="Confirm Password"
                    placeholder="Confirm your password"
                    required
                  />
                </Stack>
              </Stack>

              <Box className="pt-6">
                <LoadingButton
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  loading={isLoading}
                  loadingText="Creating Account..."
                  disabled={!isValid}
                  sx={{
                    backgroundColor: "#3b82f6",
                    "&:hover": {
                      backgroundColor: "#2563eb",
                    },
                  }}
                >
                  Create Account
                </LoadingButton>
              </Box>

              <Box className="text-center pt-4">
                <Typography variant="body2" className="text-gray-600">
                  Already have an account?{" "}
                  <Link
                    component={RouterLink}
                    to="/login"
                    className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                    sx={{ textDecoration: "none" }}
                  >
                    Sign in here
                  </Link>
                </Typography>
              </Box>
            </form>
          </Paper>

          <Box className="mt-8 text-center">
            <Typography variant="body2" className="text-gray-500">
              By creating an account, you agree to our{" "}
              <Link href="#" className="text-blue-600 hover:text-blue-500">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="#" className="text-blue-600 hover:text-blue-500">
                Privacy Policy
              </Link>
            </Typography>
          </Box>
        </Box>
      </Container>
    </div>
  );
};

export default SignUp;
