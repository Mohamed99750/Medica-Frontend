import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box,
  IconButton,
  Divider,
} from "@mui/material";
import { Close, Warning, Delete, AccessTime } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store";
import { deleteSlotAction } from "../../store/slots/slot.action";
import Toast from "./Toast";
import type { Slot } from "../../types/slot.types";

interface DeleteSlotDialogProps {
  open: boolean;
  onClose: () => void;
  onSlotDeleted: () => void;
  slot: Slot | null;
}

const DeleteSlotDialog: React.FC<DeleteSlotDialogProps> = ({
  open,
  onClose,
  onSlotDeleted,
  slot,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteSlot = async () => {
    if (!slot) return;

    setIsDeleting(true);

    try {
      const result = await dispatch(deleteSlotAction(slot.id));

      if (deleteSlotAction.fulfilled.match(result)) {
        Toast.success("Time slot deleted successfully!");
        onClose();
        onSlotDeleted();
      } else {
        const error = result.payload as { message: string };
        Toast.error(error.message || "Failed to delete slot");
      }
    } catch (error) {
      console.error("Delete slot error:", error);
      Toast.error("Something went wrong. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDateTime = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(date));
  };

  if (!slot) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "1rem",
          p: 1,
        },
      }}
    >
      <DialogTitle sx={{ p: 3, pb: 2 }}>
        <Box className="flex items-center justify-between">
          <Box className="flex items-center gap-2">
            <Warning sx={{ color: "#ef4444", fontSize: 28 }} />
            <Typography variant="h6" className="font-semibold text-gray-900">
              Delete Time Slot
            </Typography>
          </Box>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ px: 3, py: 2 }}>
        <Box className="space-y-4">
          <Typography variant="body1" className="text-gray-700">
            Are you sure you want to delete this time slot? This action cannot
            be undone.
          </Typography>

          <Box className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <Box className="flex items-center gap-2 mb-3">
              <AccessTime className="text-blue-600" />
              <Typography variant="h6" className="font-semibold text-gray-900">
                Slot #{slot.id}
              </Typography>
            </Box>

            <Typography variant="body2" className="text-gray-600 mb-2">
              <strong>Start:</strong> {formatDateTime(slot.startTime)}
            </Typography>

            <Typography variant="body2" className="text-gray-600 mb-3">
              <strong>End:</strong> {formatDateTime(slot.endTime)}
            </Typography>

            <Divider className="my-2" />

            <Box className="flex items-center justify-between">
              <Typography variant="body2" className="text-gray-500">
                Duration:{" "}
                {Math.round(
                  (new Date(slot.endTime).getTime() -
                    new Date(slot.startTime).getTime()) /
                    (1000 * 60)
                )}{" "}
                minutes
              </Typography>

              <Typography
                variant="body2"
                className={`font-semibold px-2 py-1 rounded ${
                  slot.isBooked
                    ? "text-red-700 bg-red-100"
                    : "text-green-700 bg-green-100"
                }`}
              >
                {slot.isBooked ? "Booked" : "Available"}
              </Typography>
            </Box>
          </Box>

          {slot.isBooked ? (
            <Box className="bg-red-50 border border-red-200 rounded-lg p-4">
              <Box className="flex items-start gap-2">
                <Warning sx={{ color: "#ef4444", fontSize: 20, mt: 0.25 }} />
                <Box>
                  <Typography
                    variant="body2"
                    className="font-semibold text-red-800 mb-1"
                  >
                    Critical Warning
                  </Typography>
                  <Typography variant="body2" className="text-red-700">
                    This slot is currently booked by a patient. Deleting it will
                    cancel their appointment. Make sure to notify the patient
                    before proceeding with this action.
                  </Typography>
                </Box>
              </Box>
            </Box>
          ) : (
            <Box className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <Box className="flex items-start gap-2">
                <Warning sx={{ color: "#f59e0b", fontSize: 20, mt: 0.25 }} />
                <Box>
                  <Typography
                    variant="body2"
                    className="font-semibold text-yellow-800 mb-1"
                  >
                    Important
                  </Typography>
                  <Typography variant="body2" className="text-yellow-700">
                    Once deleted, this time slot will no longer be available for
                    patient bookings. You'll need to create a new slot if you
                    want to offer this time again.
                  </Typography>
                </Box>
              </Box>
            </Box>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 2 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          disabled={isDeleting}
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
          onClick={handleDeleteSlot}
          variant="contained"
          disabled={isDeleting}
          startIcon={<Delete />}
          sx={{
            backgroundColor: "#ef4444",
            "&:hover": { backgroundColor: "#dc2626" },
            borderRadius: "0.5rem",
            textTransform: "none",
            fontWeight: 600,
            ml: 2,
          }}
        >
          {isDeleting ? "Deleting..." : "Delete Slot"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteSlotDialog;
