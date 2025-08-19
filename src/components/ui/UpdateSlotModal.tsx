import React, { useEffect } from "react";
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
import { updateSlotAction } from "../../store/slots/slot.action";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store";
import type { UpdateSlotDto } from "../../dtos/slots.dto";
import type { Slot } from "../../types/slot.types";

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

interface UpdateSlotModalProps {
  open: boolean;
  onClose: () => void;
  onSlotUpdated: () => void;
  slot: Slot | null;
}

interface FormData {
  startTime: string;
  endTime: string;
}

const UpdateSlotModal: React.FC<UpdateSlotModalProps> = ({
  open,
  onClose,
  onSlotUpdated,
  slot,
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

  useEffect(() => {
    if (slot) {
      const formatForInput = (date: Date) => {
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        const hours = String(d.getHours()).padStart(2, "0");
        const minutes = String(d.getMinutes()).padStart(2, "0");
        return `${year}-${month}-${day}T${hours}:${minutes}`;
      };

      reset({
        startTime: formatForInput(slot.startTime),
        endTime: formatForInput(slot.endTime),
      });
    }
  }, [slot, reset]);

  const onSubmitSlot = async (data: FormData) => {
    if (!slot) return;

    try {
      const slotData: UpdateSlotDto = {
        id: slot.id,
        startTime: new Date(data.startTime),
        endTime: new Date(data.endTime),
      };

      const result = await dispatch(updateSlotAction(slotData));

      if (updateSlotAction.fulfilled.match(result)) {
        Toast.success("Time slot updated successfully!");
        handleCloseModal();
        onSlotUpdated();
      } else {
        const error = result.payload as { message: string };
        Toast.error(error.message || "Failed to update slot");
      }
    } catch (error) {
      console.error("Update slot error:", error);
      Toast.error("Something went wrong. Please try again.");
    }
  };

  const handleCloseModal = () => {
    reset();
    onClose();
  };

  if (!slot) return null;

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
            Update Time Slot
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
                  Updating slot:
                </Typography>
                <Typography
                  variant="body1"
                  className="font-medium text-gray-900"
                >
                  Slot ID: #{slot.id}
                </Typography>
                <Typography
                  variant="body2"
                  className={`font-medium ${
                    slot.isBooked ? "text-red-600" : "text-green-600"
                  }`}
                >
                  Status: {slot.isBooked ? "Booked" : "Available"}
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

              {slot.isBooked && (
                <Box className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <Typography variant="body2" className="text-yellow-800">
                    <strong>Warning:</strong> This slot is already booked.
                    Changing the time may affect the patient's appointment.
                  </Typography>
                </Box>
              )}

              <Box className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <Typography variant="body2" className="text-blue-800">
                  <strong>Tips:</strong>
                  <br />
                  • Make sure the updated time doesn't overlap with other slots
                  <br />
                  • Consider notifying patients if this slot is booked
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
                  {isSubmitting ? "Updating..." : "Update Slot"}
                </Button>
              </Box>
            </Box>
          </form>
        </Box>
      </Paper>
    </Modal>
  );
};

export default UpdateSlotModal;
