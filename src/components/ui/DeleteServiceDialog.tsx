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
} from "@mui/material";
import { Close, Warning, Delete } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store";
import { deleteServiceAction } from "../../store/services/service.action";
import Toast from "./Toast";
import type { Service } from "../../types/service.types";

interface DeleteServiceDialogProps {
  open: boolean;
  onClose: () => void;
  onServiceDeleted: () => void;
  service: Service | null;
}

const DeleteServiceDialog: React.FC<DeleteServiceDialogProps> = ({
  open,
  onClose,
  onServiceDeleted,
  service,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteService = async () => {
    if (!service) return;

    setIsDeleting(true);

    try {
      const result = await dispatch(deleteServiceAction(service.id));

      if (deleteServiceAction.fulfilled.match(result)) {
        Toast.success("Service deleted successfully!");
        onClose();
        onServiceDeleted();
      } else {
        const error = result.payload as { message: string };
        Toast.error(error.message || "Failed to delete service");
      }
    } catch (error) {
      console.error("Delete service error:", error);
      Toast.error("Something went wrong. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  if (!service) return null;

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
              Delete Service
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
            Are you sure you want to delete this service? This action cannot be
            undone.
          </Typography>

          <Box className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <Typography
              variant="h6"
              className="font-semibold text-gray-900 mb-2"
            >
              {service.title}
            </Typography>
            <Typography variant="body2" className="text-gray-600 mb-2">
              {service.description}
            </Typography>
            <Box className="flex items-center justify-between">
              <Typography
                variant="body2"
                className="text-sm text-gray-500 bg-gray-200 px-2 py-1 rounded"
              >
                {service.category}
              </Typography>
              <Typography variant="h6" className="font-bold text-green-600">
                ${service.price}
              </Typography>
            </Box>
          </Box>

          <Box className="bg-red-50 border border-red-200 rounded-lg p-4">
            <Box className="flex items-start gap-2">
              <Warning sx={{ color: "#ef4444", fontSize: 20, mt: 0.25 }} />
              <Box>
                <Typography
                  variant="body2"
                  className="font-semibold text-red-800 mb-1"
                >
                  Warning
                </Typography>
                <Typography variant="body2" className="text-red-700">
                  All associated bookings and appointments will also be
                  affected. Make sure to notify your patients before deleting
                  this service.
                </Typography>
              </Box>
            </Box>
          </Box>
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
          onClick={handleDeleteService}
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
          {isDeleting ? "Deleting..." : "Delete Service"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteServiceDialog;
