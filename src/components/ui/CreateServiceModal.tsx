import React, { useState } from "react";
import {
  Modal,
  Paper,
  Box,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Close } from "@mui/icons-material";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Toast from "./Toast";
import ImageUpload from "./ImageUpload";
import { createServiceAction } from "../../store/services/service.action";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store";

const serviceSchema = yup
  .object({
    title: yup
      .string()
      .required("Service title is required")
      .min(3, "Title must be at least 3 characters"),
    description: yup
      .string()
      .required("Description is required")
      .min(10, "Description must be at least 10 characters"),
    price: yup
      .number()
      .required("Price is required")
      .positive("Price must be positive")
      .min(1, "Price must be at least $1"),
    category: yup
      .string()
      .required("Category is required")
      .oneOf(
        ["Dentistry", "Cardiology", "Neurology"] as const,
        "Invalid category"
      ),
  })
  .required();

type ServiceFormData = yup.InferType<typeof serviceSchema>;

interface CreateServiceModalProps {
  open: boolean;
  onClose: () => void;
  onServiceCreated: () => void;
}

const CreateServiceModal: React.FC<CreateServiceModalProps> = ({
  open,
  onClose,
  onServiceCreated,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ServiceFormData>({
    resolver: yupResolver(serviceSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      category: "Cardiology",
    },
  });

  const handleCloseModal = () => {
    onClose();
    reset();
    setSelectedImage(null);
  };

  const onSubmitService = async (data: ServiceFormData) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("price", data.price.toString());
      formData.append("category", data.category);

      if (selectedImage) {
        formData.append("image", selectedImage);
      }

      dispatch(createServiceAction(formData));
      Toast.success("Service created successfully!");
      handleCloseModal();
      onServiceCreated();
    } catch (error) {
      console.error("Error creating service:", error);
      Toast.error("Failed to create service. Please try again.");
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleCloseModal}
      className="flex items-center justify-center p-4"
    >
      <Paper
        className="w-full max-w-md max-h-[90vh] overflow-y-auto"
        sx={{
          borderRadius: "0.75rem",
          p: 0,
          outline: "none",
        }}
      >
        <Box className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-lg">
          <Box className="flex justify-between items-center">
            <Typography variant="h6" className="font-semibold text-gray-900">
              Create New Service
            </Typography>
            <IconButton
              onClick={handleCloseModal}
              size="small"
              sx={{ color: "#6b7280" }}
            >
              <Close />
            </IconButton>
          </Box>
        </Box>

        <Box className="px-6 py-4">
          <form onSubmit={handleSubmit(onSubmitService)}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Service Title"
                    fullWidth
                    error={!!errors.title}
                    helperText={errors.title?.message}
                    placeholder="e.g., General Checkup"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "0.5rem",
                      },
                    }}
                  />
                )}
              />

              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Description"
                    fullWidth
                    multiline
                    rows={3}
                    error={!!errors.description}
                    helperText={errors.description?.message}
                    placeholder="Describe your service in detail..."
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "0.5rem",
                      },
                    }}
                  />
                )}
              />

              <Controller
                name="price"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Price"
                    fullWidth
                    type="number"
                    error={!!errors.price}
                    helperText={errors.price?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">$</InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "0.5rem",
                      },
                    }}
                  />
                )}
              />

              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <FormControl
                    fullWidth
                    error={!!errors.category}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "0.5rem",
                      },
                    }}
                  >
                    <InputLabel>Category</InputLabel>
                    <Select {...field} label="Category">
                      <MenuItem value="Cardiology">
                        <Box className="flex items-center gap-2">
                          <Box
                            className="w-3 h-3 rounded-full"
                            sx={{ backgroundColor: "#ef4444" }}
                          />
                          Cardiology
                        </Box>
                      </MenuItem>
                      <MenuItem value="Dentistry">
                        <Box className="flex items-center gap-2">
                          <Box
                            className="w-3 h-3 rounded-full"
                            sx={{ backgroundColor: "#3b82f6" }}
                          />
                          Dentistry
                        </Box>
                      </MenuItem>
                      <MenuItem value="Neurology">
                        <Box className="flex items-center gap-2">
                          <Box
                            className="w-3 h-3 rounded-full"
                            sx={{ backgroundColor: "#8b5cf6" }}
                          />
                          Neurology
                        </Box>
                      </MenuItem>
                    </Select>
                    {errors.category && (
                      <Typography
                        variant="caption"
                        className="text-red-600 mt-1 ml-3"
                      >
                        {errors.category.message}
                      </Typography>
                    )}
                  </FormControl>
                )}
              />

              {/* Image Upload */}
              <Box className="flex flex-col items-center">
                <Typography variant="subtitle2" className="text-gray-700 mb-2">
                  Service Image (Optional)
                </Typography>
                <ImageUpload
                  onImageSelect={setSelectedImage}
                  disabled={isSubmitting}
                />
              </Box>

              <Box className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outlined"
                  fullWidth
                  onClick={handleCloseModal}
                  sx={{
                    borderRadius: "0.5rem",
                    textTransform: "none",
                    borderColor: "#d1d5db",
                    color: "#6b7280",
                    "&:hover": {
                      borderColor: "#9ca3af",
                      backgroundColor: "#f9fafb",
                    },
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={isSubmitting}
                  sx={{
                    backgroundColor: "#3b82f6",
                    "&:hover": { backgroundColor: "#2563eb" },
                    borderRadius: "0.5rem",
                    textTransform: "none",
                    fontWeight: 600,
                  }}
                >
                  {isSubmitting ? "Creating..." : "Create Service"}
                </Button>
              </Box>
            </Box>
          </form>
        </Box>
      </Paper>
    </Modal>
  );
};

export default CreateServiceModal;
