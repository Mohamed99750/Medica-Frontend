import React, { useEffect, useState } from "react";
import {
  Modal,
  Paper,
  Box,
  Typography,
  Button,
  IconButton,
  Chip,
  Card,
  CardContent,
  CardActions,
  Divider,
  CircularProgress,
} from "@mui/material";
import {
  Close,
  Add,
  Edit,
  Delete,
  AccessTime,
  CheckCircle,
  Cancel,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import { getSlotsForServiceAction } from "../../store/slots/slot.action";

import type { Service } from "../../types/service.types";
import type { Slot } from "../../types/slot.types";
import CreateSlotModal from "./CreateSlotModal";
import UpdateSlotModal from "./UpdateSlotModal";
import DeleteSlotDialog from "./DeleteSlotDialog";

interface ServiceSlotsModalProps {
  open: boolean;
  onClose: () => void;
  service: Service | null;
}

const ServiceSlotsModal: React.FC<ServiceSlotsModalProps> = ({
  open,
  onClose,
  service,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { slots, loading } = useSelector((state: RootState) => state.slot);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);

  useEffect(() => {
    if (service && open) {
      dispatch(getSlotsForServiceAction(service.id));
    }
  }, [service, open, dispatch]);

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

  const handleCreateSlot = () => {
    setIsCreateModalOpen(true);
  };

  const handleEditSlot = (slot: Slot) => {
    setSelectedSlot(slot);
    setIsUpdateModalOpen(true);
  };

  const handleDeleteSlot = (slot: Slot) => {
    setSelectedSlot(slot);
    setIsDeleteDialogOpen(true);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const handleCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
    setSelectedSlot(null);
  };

  const handleCloseDeleteDialog = () => {
    setIsDeleteDialogOpen(false);
    setSelectedSlot(null);
  };

  const handleSlotCreated = () => {
    if (service) {
      dispatch(getSlotsForServiceAction(service.id));
    }
  };

  const handleSlotUpdated = () => {
    if (service) {
      dispatch(getSlotsForServiceAction(service.id));
    }
  };

  const handleSlotDeleted = () => {
    if (service) {
      dispatch(getSlotsForServiceAction(service.id));
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Cardiology":
        return "#ef4444";
      case "Dentistry":
        return "#3b82f6";
      case "Neurology":
        return "#8b5cf6";
      default:
        return "#6b7280";
    }
  };

  if (!service) return null;

  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        className="flex items-center justify-center p-4"
      >
        <Paper
          className="w-full max-w-4xl max-h-[90vh] overflow-y-auto"
          sx={{
            borderRadius: "1rem",
            outline: "none",
          }}
        >
          <Box className="flex items-center justify-between p-6 border-b border-gray-200">
            <Box>
              <Typography
                variant="h5"
                className="font-semibold text-gray-900 mb-2"
              >
                Manage Time Slots
              </Typography>
              <Box className="flex items-center gap-3">
                <Typography variant="h6" className="text-gray-700">
                  {service.title}
                </Typography>
                <Chip
                  label={service.category}
                  size="small"
                  sx={{
                    backgroundColor: getCategoryColor(service.category),
                    color: "white",
                    fontWeight: 600,
                  }}
                />
                <Typography
                  variant="body2"
                  className="text-green-600 font-semibold"
                >
                  ${service.price}
                </Typography>
              </Box>
            </Box>
            <IconButton onClick={onClose} size="small">
              <Close />
            </IconButton>
          </Box>

          <Box className="p-6">
            <Box className="flex justify-between items-center mb-6">
              <Box className="flex items-center gap-2">
                <AccessTime className="text-blue-600" />
                <Typography
                  variant="h6"
                  className="font-semibold text-gray-900"
                >
                  Time Slots
                </Typography>
                <Chip
                  label={slots.length}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              </Box>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleCreateSlot}
                sx={{
                  backgroundColor: "#3b82f6",
                  "&:hover": { backgroundColor: "#2563eb" },
                  borderRadius: "0.5rem",
                  textTransform: "none",
                  fontWeight: 600,
                  px: 3,
                }}
              >
                Create New Slot
              </Button>
            </Box>

            {loading && (
              <Box className="flex justify-center items-center py-12">
                <CircularProgress />
              </Box>
            )}

            {!loading && slots.length === 0 && (
              <Box className="text-center py-12">
                <AccessTime sx={{ fontSize: 64, color: "#d1d5db", mb: 2 }} />
                <Typography variant="h6" className="text-gray-500 mb-2">
                  No time slots created yet
                </Typography>
                <Typography variant="body2" className="text-gray-400 mb-4">
                  Create your first time slot to start accepting bookings
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={handleCreateSlot}
                  sx={{
                    backgroundColor: "#3b82f6",
                    "&:hover": { backgroundColor: "#2563eb" },
                  }}
                >
                  Create First Slot
                </Button>
              </Box>
            )}

            {!loading && slots.length > 0 && (
              <Box className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {slots.map((slot) => (
                  <Card
                    key={slot.id}
                    className="transition-all duration-300 hover:shadow-lg"
                    sx={{
                      borderRadius: "0.75rem",
                      border: slot.isBooked
                        ? "2px solid #ef4444"
                        : "1px solid #e5e7eb",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: "0 10px 25px -3px rgba(0, 0, 0, 0.1)",
                      },
                    }}
                  >
                    <CardContent className="p-4">
                      <Box className="flex justify-between items-start mb-3">
                        <Chip
                          icon={slot.isBooked ? <Cancel /> : <CheckCircle />}
                          label={slot.isBooked ? "Booked" : "Available"}
                          size="small"
                          color={slot.isBooked ? "error" : "success"}
                          variant="outlined"
                        />
                      </Box>

                      <Typography
                        variant="body2"
                        className="text-gray-600 mb-2"
                      >
                        <strong>Start:</strong> {formatDateTime(slot.startTime)}
                      </Typography>

                      <Typography
                        variant="body2"
                        className="text-gray-600 mb-3"
                      >
                        <strong>End:</strong> {formatDateTime(slot.endTime)}
                      </Typography>

                      <Divider className="my-2" />

                      <Typography variant="caption" className="text-gray-500">
                        Duration:{" "}
                        {Math.round(
                          (new Date(slot.endTime).getTime() -
                            new Date(slot.startTime).getTime()) /
                            (1000 * 60)
                        )}{" "}
                        minutes
                      </Typography>
                    </CardContent>

                    <CardActions className="px-4 pb-4 pt-0">
                      <Button
                        size="small"
                        startIcon={<Edit />}
                        onClick={() => handleEditSlot(slot)}
                        disabled={slot.isBooked}
                        sx={{
                          color: "#3b82f6",
                          "&:hover": { backgroundColor: "#eff6ff" },
                          "&:disabled": { color: "#9ca3af" },
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="small"
                        startIcon={<Delete />}
                        onClick={() => handleDeleteSlot(slot)}
                        disabled={slot.isBooked}
                        sx={{
                          color: "#ef4444",
                          "&:hover": { backgroundColor: "#fef2f2" },
                          "&:disabled": { color: "#9ca3af" },
                        }}
                      >
                        Delete
                      </Button>
                    </CardActions>
                  </Card>
                ))}
              </Box>
            )}
          </Box>
        </Paper>
      </Modal>

      <CreateSlotModal
        open={isCreateModalOpen}
        onClose={handleCloseCreateModal}
        onSlotCreated={handleSlotCreated}
        service={service}
      />

      <UpdateSlotModal
        open={isUpdateModalOpen}
        onClose={handleCloseUpdateModal}
        onSlotUpdated={handleSlotUpdated}
        slot={selectedSlot}
      />

      <DeleteSlotDialog
        open={isDeleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        onSlotDeleted={handleSlotDeleted}
        slot={selectedSlot}
      />
    </>
  );
};

export default ServiceSlotsModal;
