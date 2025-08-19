import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Container,
  Paper,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import {
  CalendarToday,
  AccessTime,
  Cancel,
  Warning,
  Close,
} from "@mui/icons-material";
import type { AppDispatch, RootState } from "../../store";
import {
  getBookingsAction,
  cancelBookingAction,
} from "../../store/bookings/bookings.action";
import Toast from "../../components/ui/Toast";
import type { Booking } from "../../types/booking.types";

const Bookings: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { bookings, loading } = useSelector(
    (state: RootState) => state.booking
  );
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);

  useEffect(() => {
    dispatch(getBookingsAction());
  }, [dispatch]);

  const handleCancelBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setCancelDialogOpen(true);
  };

  const handleConfirmCancel = async () => {
    if (!selectedBooking) return;

    setIsCancelling(true);

    try {
      const result = await dispatch(cancelBookingAction(selectedBooking.id));

      if (cancelBookingAction.fulfilled.match(result)) {
        Toast.success("Booking cancelled successfully!");
        setCancelDialogOpen(false);
        setSelectedBooking(null);
        // Refresh bookings
        dispatch(getBookingsAction());
      } else {
        const error = result.payload as { message: string };
        Toast.error(error.message || "Failed to cancel booking");
      }
    } catch (error) {
      console.error("Cancel booking error:", error);
      Toast.error("Failed to cancel booking. Please try again.");
    } finally {
      setIsCancelling(false);
    }
  };

  const handleCloseCancelDialog = () => {
    setCancelDialogOpen(false);
    setSelectedBooking(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "success";
      case "completed":
        return "info";
      case "cancelled":
        return "error";
      default:
        return "default";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Confirmed";
      case "completed":
        return "Completed";
      case "cancelled":
        return "Cancelled";
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(dateString));
  };

  const formatTime = (dateString: string) => {
    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(dateString));
  };

  return (
    <Container maxWidth="lg" className="py-8">
      <Paper className="p-6 rounded-lg shadow-lg">
        <Box className="flex items-center gap-3 mb-6">
          <CalendarToday className="text-blue-600 text-3xl" />
          <Box>
            <Typography variant="h4" className="font-bold text-gray-900">
              My Bookings
            </Typography>
            <Typography variant="body1" className="text-gray-600">
              Manage your medical appointments
            </Typography>
          </Box>
        </Box>

        {loading ? (
          <Box className="flex justify-center items-center py-12">
            <CircularProgress />
          </Box>
        ) : bookings.length === 0 ? (
          <Alert severity="info" className="mb-4">
            You don't have any bookings yet. Book your first appointment from
            the services page.
          </Alert>
        ) : (
          <Box className="space-y-4">
            {bookings.map((booking) => (
              <Card
                key={booking.id}
                className="transition-all duration-300 hover:shadow-md"
                sx={{ borderRadius: "0.75rem" }}
              >
                <CardContent className="p-6">
                  <Box className="flex justify-between items-start mb-4">
                    <Box className="flex items-center gap-3">
                      <AccessTime className="text-blue-600" />
                      <Box>
                        <Typography
                          variant="h6"
                          className="font-semibold text-gray-900"
                        >
                          Booking #{booking.id}
                        </Typography>
                        <Typography variant="body2" className="text-gray-600">
                          Service ID: {booking.serviceId} | Slot ID:{" "}
                          {booking.slotId}
                        </Typography>
                      </Box>
                    </Box>
                    <Chip
                      label={getStatusText(booking.status)}
                      color={
                        getStatusColor(booking.status) as
                          | "success"
                          | "info"
                          | "error"
                          | "default"
                      }
                      variant="outlined"
                      size="small"
                    />
                  </Box>

                  <Box className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <Box>
                      <Typography
                        variant="body2"
                        className="text-gray-600 mb-1"
                      >
                        <strong>Service:</strong> Service #{booking.serviceId}
                      </Typography>
                      <Typography
                        variant="body2"
                        className="text-gray-600 mb-1"
                      >
                        <strong>Date:</strong>{" "}
                        {formatDate(new Date().toISOString())}
                      </Typography>
                      <Typography variant="body2" className="text-gray-600">
                        <strong>Time:</strong>{" "}
                        {formatTime(new Date().toISOString())}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography
                        variant="body2"
                        className="text-gray-600 mb-1"
                      >
                        <strong>Status:</strong> {getStatusText(booking.status)}
                      </Typography>
                      <Typography
                        variant="body2"
                        className="text-gray-600 mb-1"
                      >
                        <strong>Booking ID:</strong> #{booking.id}
                      </Typography>
                      <Typography variant="body2" className="text-gray-600">
                        <strong>Created:</strong>{" "}
                        {formatDate(new Date().toISOString())}
                      </Typography>
                    </Box>
                  </Box>

                  {booking.status === "confirmed" && (
                    <Box className="flex justify-end">
                      <Button
                        variant="outlined"
                        color="error"
                        startIcon={<Cancel />}
                        onClick={() => handleCancelBooking(booking)}
                        sx={{
                          borderRadius: "0.5rem",
                          textTransform: "none",
                          fontWeight: 600,
                        }}
                      >
                        Cancel Booking
                      </Button>
                    </Box>
                  )}
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Paper>

      {/* Cancel Booking Dialog */}
      <Dialog
        open={cancelDialogOpen}
        onClose={handleCloseCancelDialog}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: "1rem" },
        }}
      >
        <DialogTitle>
          <Box className="flex items-center justify-between">
            <Box className="flex items-center gap-2">
              <Warning sx={{ color: "#ef4444", fontSize: 28 }} />
              <Typography variant="h6" className="font-semibold text-gray-900">
                Cancel Booking
              </Typography>
            </Box>
            <IconButton onClick={handleCloseCancelDialog} size="small">
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Box className="space-y-4">
            <Typography variant="body1" className="text-gray-700">
              Are you sure you want to cancel this booking? This action cannot
              be undone.
            </Typography>

            {selectedBooking && (
              <Box className="bg-gray-50 rounded-lg p-4">
                <Typography variant="body2" className="text-gray-600 mb-2">
                  <strong>Booking Details:</strong>
                </Typography>
                <Typography variant="body2" className="text-gray-600 mb-1">
                  Booking ID: #{selectedBooking.id}
                </Typography>
                <Typography variant="body2" className="text-gray-600 mb-1">
                  Service ID: {selectedBooking.serviceId}
                </Typography>
                <Typography variant="body2" className="text-gray-600">
                  Slot ID: {selectedBooking.slotId}
                </Typography>
              </Box>
            )}

            <Alert severity="warning">
              Cancelling this booking will free up the time slot for other
              patients. You may need to book a new appointment if you still need
              medical care.
            </Alert>
          </Box>
        </DialogContent>

        <DialogActions className="p-6 pt-0">
          <Button
            onClick={handleCloseCancelDialog}
            variant="outlined"
            disabled={isCancelling}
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
            Keep Booking
          </Button>
          <Button
            onClick={handleConfirmCancel}
            variant="contained"
            color="error"
            disabled={isCancelling}
            sx={{
              borderRadius: "0.5rem",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            {isCancelling ? "Cancelling..." : "Cancel Booking"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Bookings;
