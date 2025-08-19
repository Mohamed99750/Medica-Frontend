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
  Divider,
  CircularProgress,
  Alert,
} from "@mui/material";
import { Close, AccessTime, CheckCircle } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import { getSlotsForServiceAction } from "../../store/slots/slot.action";
import { createBookingAction } from "../../store/bookings/bookings.action";
import Toast from "./Toast";
import type { Service } from "../../types/service.types";
import type { Slot } from "../../types/slot.types";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  service: Service | null;
}

const BookingModal: React.FC<BookingModalProps> = ({
  open,
  onClose,
  service,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { slots, loading } = useSelector((state: RootState) => state.slot);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    if (service && open) {
      dispatch(getSlotsForServiceAction(service.id));
    }
  }, [service, open, dispatch]);

  const availableSlots = slots.filter((slot) => !slot.isBooked);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(new Date(date));
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(date));
  };

  const getDuration = (startTime: Date, endTime: Date) => {
    const duration = Math.round(
      (new Date(endTime).getTime() - new Date(startTime).getTime()) /
        (1000 * 60)
    );
    return duration;
  };

  const handleSlotSelect = (slot: Slot) => {
    setSelectedSlot(slot);
  };

  const handleBookAppointment = async () => {
    if (!selectedSlot || !service) return;

    setIsBooking(true);

    try {
      const bookingData = {
        slotId: selectedSlot.id,
        serviceId: service.id,
      };

      const result = await dispatch(createBookingAction(bookingData));

      if (createBookingAction.fulfilled.match(result)) {
        Toast.success("Appointment booked successfully!");
        onClose();
        setSelectedSlot(null);
      } else {
        const error = result.payload as { message: string };
        Toast.error(error.message || "Failed to book appointment");
      }
    } catch (error) {
      console.error("Booking error:", error);
      Toast.error("Failed to book appointment. Please try again.");
    } finally {
      setIsBooking(false);
    }
  };

  const handleCloseModal = () => {
    setSelectedSlot(null);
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
              Book Appointment
            </Typography>
            <Box className="flex items-center gap-3">
              <Typography variant="h6" className="text-gray-700">
                {service.title}
              </Typography>
              <Chip
                label={service.category}
                size="small"
                sx={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  fontWeight: 600,
                }}
              />
              <Typography
                variant="body2"
                className="text-green-600 font-semibold"
              >
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "EGP",
                }).format(service.price)}
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={handleCloseModal} size="small">
            <Close />
          </IconButton>
        </Box>

        <Box className="p-6">
          <Box className="bg-gray-50 rounded-lg p-4 mb-6">
            <Typography variant="body1" className="text-gray-700 mb-2">
              {service.description}
            </Typography>
          </Box>

          <Box className="mb-6">
            <Box className="flex items-center gap-2 mb-4">
              <AccessTime className="text-blue-600" />
              <Typography variant="h6" className="font-semibold text-gray-900">
                Available Time Slots
              </Typography>
              <Chip
                label={availableSlots.length}
                size="small"
                color="primary"
                variant="outlined"
              />
            </Box>

            {loading && (
              <Box className="flex justify-center items-center py-12">
                <CircularProgress />
              </Box>
            )}

            {!loading && availableSlots.length === 0 && (
              <Alert severity="info" className="mb-4">
                No available slots for this service at the moment. Please check
                back later or contact the provider.
              </Alert>
            )}

            {!loading && availableSlots.length > 0 && (
              <Box className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {availableSlots.map((slot) => (
                  <Card
                    key={slot.id}
                    className={`transition-all duration-300 cursor-pointer ${
                      selectedSlot?.id === slot.id
                        ? "ring-2 ring-blue-500 shadow-lg"
                        : "hover:shadow-md"
                    }`}
                    onClick={() => handleSlotSelect(slot)}
                    sx={{
                      borderRadius: "0.75rem",
                      border:
                        selectedSlot?.id === slot.id
                          ? "2px solid #3b82f6"
                          : "1px solid #e5e7eb",
                    }}
                  >
                    <CardContent className="p-4">
                      <Box className="flex justify-between items-start mb-3">
                        <Chip
                          icon={<CheckCircle />}
                          label="Available"
                          size="small"
                          color="success"
                          variant="outlined"
                        />
                        {selectedSlot?.id === slot.id && (
                          <Chip
                            label="Selected"
                            size="small"
                            sx={{
                              backgroundColor: "#3b82f6",
                              color: "white",
                              fontWeight: 600,
                            }}
                          />
                        )}
                      </Box>

                      <Typography
                        variant="h6"
                        className="font-semibold text-gray-900 mb-2"
                      >
                        {formatDate(slot.startTime)}
                      </Typography>

                      <Typography
                        variant="body2"
                        className="text-gray-600 mb-2"
                      >
                        <strong>Start:</strong> {formatTime(slot.startTime)}
                      </Typography>

                      <Typography
                        variant="body2"
                        className="text-gray-600 mb-3"
                      >
                        <strong>End:</strong> {formatTime(slot.endTime)}
                      </Typography>

                      <Divider className="my-2" />

                      <Typography variant="body2" className="text-gray-500">
                        Duration: {getDuration(slot.startTime, slot.endTime)}{" "}
                        minutes
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            )}
          </Box>

          {selectedSlot && (
            <Box className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <Typography
                variant="h6"
                className="font-semibold text-blue-900 mb-3"
              >
                Booking Summary
              </Typography>
              <Box className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Box>
                  <Typography variant="body2" className="text-blue-700 mb-1">
                    <strong>Service:</strong> {service.title}
                  </Typography>
                  <Typography variant="body2" className="text-blue-700 mb-1">
                    <strong>Date:</strong> {formatDate(selectedSlot.startTime)}
                  </Typography>
                  <Typography variant="body2" className="text-blue-700 mb-1">
                    <strong>Time:</strong> {formatTime(selectedSlot.startTime)}{" "}
                    - {formatTime(selectedSlot.endTime)}
                  </Typography>
                  <Typography variant="body2" className="text-blue-700">
                    <strong>Duration:</strong>{" "}
                    {getDuration(selectedSlot.startTime, selectedSlot.endTime)}{" "}
                    minutes
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" className="text-blue-700 mb-1">
                    <strong>Category:</strong> {service.category}
                  </Typography>
                  <Typography variant="h6" className="font-bold text-green-600">
                    <strong>Total:</strong>{" "}
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "EGP",
                    }).format(service.price)}
                  </Typography>
                </Box>
              </Box>
            </Box>
          )}

          <Box className="flex gap-3 justify-end">
            <Button
              variant="outlined"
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
              variant="contained"
              disabled={!selectedSlot || isBooking}
              onClick={handleBookAppointment}
              sx={{
                backgroundColor: "#3b82f6",
                "&:hover": { backgroundColor: "#2563eb" },
                "&:disabled": { backgroundColor: "#9ca3af" },
                borderRadius: "0.5rem",
                textTransform: "none",
                fontWeight: 600,
                px: 4,
              }}
            >
              {isBooking ? "Booking..." : "Confirm Booking"}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Modal>
  );
};

export default BookingModal;
