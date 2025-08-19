import React from "react";
import {
  Modal,
  Paper,
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
} from "@mui/material";
import { Close } from "@mui/icons-material";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Toast from "./Toast";
import { createSlotAction } from "../../store/slots/slot.action";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store";
import type { CreateSlotDto } from "../../dtos/slots.dto";
import type { Service } from "../../types/service.types";

const slotSchema = yup
  .object({
    startTime: yup.string().required("Start time is required"),
    endTime: yup
      .string()
      .required("End time is required")
      .test(
        "end-after-start",
        "End time must be after start time",
        function (value) {
          const { startTime } = this.parent;
          if (!startTime || !value) return true;
          return new Date(value) > new Date(startTime);
        }
      ),
  })
  .required();

interface CreateSlotModalProps {
  open: boolean;
  onClose: () => void;
  onSlotCreated: () => void;
  service: Service | null;
}

interface FormData {
  startTime: string;
  endTime: string;
}

const CreateSlotModal: React.FC<CreateSlotModalProps> = ({
  open,
  onClose,
  onSlotCreated,
  service,
}) => {
  const dispatch = useDispatch<AppDispatch>();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(slotSchema),
    defaultValues: {
      startTime: "",
      endTime: "",
    },
  });

  const onSubmitSlot = async (data: FormData) => {
    if (!service) return;

    try {
      const slotData: CreateSlotDto = {
        startTime: new Date(data.startTime),
        endTime: new Date(data.endTime),
        serviceId: service.id,
      };

      const result = await dispatch(createSlotAction(slotData));

      if (createSlotAction.fulfilled.match(result)) {
        Toast.success("Time slot created successfully!");
        handleCloseModal();
        onSlotCreated();
      } else {
        const error = result.payload as { message: string };
        Toast.error(error.message || "Failed to create slot");
      }
    } catch (error) {
      console.error("Create slot error:", error);
      Toast.error("Something went wrong. Please try again.");
    }
  };

  const handleCloseModal = () => {
    reset();
    onClose();
  };

  if (!service) return null;

  return (
    <Modal
      open={open}
      onClose={handleCloseModal}
      className="flex items-center justify-center p-4"
    >
      <Paper
        className="w-full max-w-md max-h-[90vh] overflow-y-auto"
        sx={{
          borderRadius: "1rem",
          outline: "none",
        }}
      >
        <Box className="flex items-center justify-between p-6 border-b border-gray-200">
          <Typography variant="h5" className="font-semibold text-gray-900">
            Create Time Slot
          </Typography>
          <IconButton onClick={handleCloseModal} size="small">
            <Close />
          </IconButton>
        </Box>

        <Box className="px-6 py-4">
          <form
            onSubmit={handleSubmit(onSubmitSlot, (errors) =>
              console.log("Form validation errors:", errors)
            )}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <Box className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <Typography variant="body2" className="text-gray-600 mb-1">
                  Creating slot for:
                </Typography>
                <Typography
                  variant="h6"
                  className="font-semibold text-gray-900"
                >
                  {service.title}
                </Typography>
                <Typography
                  variant="body2"
                  className="text-green-600 font-medium"
                >
                  ${service.price}
                </Typography>
              </Box>

              <Controller
                name="startTime"
                control={control}
                render={({ field }) => {
                  const now = new Date();
                  const minDateTime = new Date(
                    now.getTime() - now.getTimezoneOffset() * 60000
                  )
                    .toISOString()
                    .slice(0, 16);

                  return (
                    <TextField
                      {...field}
                      label="Start Time"
                      type="datetime-local"
                      fullWidth
                      error={!!errors.startTime}
                      helperText={errors.startTime?.message}
                      inputProps={{
                        min: minDateTime,
                      }}
                      InputLabelProps={{
                        shrink: true,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "0.5rem",
                        },
                      }}
                    />
                  );
                }}
              />

              <Controller
                name="endTime"
                control={control}
                render={({ field }) => {
                  const startTime = watch("startTime");
                  const minEndTime = startTime
                    ? new Date(startTime).getTime() + 60000
                    : new Date().getTime();
                  const minEndDateTime = new Date(
                    minEndTime - new Date().getTimezoneOffset() * 60000
                  )
                    .toISOString()
                    .slice(0, 16);

                  return (
                    <TextField
                      {...field}
                      label="End Time"
                      type="datetime-local"
                      fullWidth
                      error={!!errors.endTime}
                      helperText={errors.endTime?.message}
                      inputProps={{
                        min: minEndDateTime,
                      }}
                      InputLabelProps={{
                        shrink: true,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "0.5rem",
                        },
                      }}
                    />
                  );
                }}
              />

              <Box className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <Typography variant="body2" className="text-blue-800">
                  <strong>Tips:</strong>
                  <br />
                  • Make sure the time slot doesn't overlap with existing slots
                  <br />
                  • Consider allowing buffer time between appointments
                  <br />• End time must be after start time
                </Typography>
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
                  {isSubmitting ? "Creating..." : "Create Slot"}
                </Button>
              </Box>
            </Box>
          </form>
        </Box>
      </Paper>
    </Modal>
  );
};

export default CreateSlotModal;
