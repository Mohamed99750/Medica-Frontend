import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Box,
  Typography,
  Paper,
  Container,
  Card,
  CardContent,
  Chip,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  LogoutOutlined,
  Add,
  Edit,
  Delete,
  MoreVert,
  LocalHospital,
  AttachMoney,
} from "@mui/icons-material";
import type { AppDispatch, RootState } from "../../store";
import { authSlice } from "../../store/auth/auth.reducer";
import Toast from "../../components/ui/Toast";
import type { Category, Service } from "../../types/service.types";
import { getServicesAction } from "../../store/services/service.action";
import CreateServiceModal from "../../components/ui/CreateServiceModal";
import UpdateServiceModal from "../../components/ui/UpdateServiceModal";
import DeleteServiceDialog from "../../components/ui/DeleteServiceDialog";
import ServiceSlotsModal from "../../components/ui/ServiceSlotsModal";

const Dashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<number | null>(
    null
  );
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isSlotsModalOpen, setIsSlotsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const { services } = useSelector((state: RootState) => state.service);

  useEffect(() => {
    dispatch(getServicesAction());
  }, [dispatch]);

  const handleSignOut = () => {
    dispatch(authSlice.actions.signOut());
    Toast.success("Signed out successfully");
    navigate("/login");
  };

  const handleMenuClick = (
    event: React.MouseEvent<HTMLElement>,
    serviceId: number
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedServiceId(serviceId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedServiceId(null);
  };

  const handleOpenCreateServiceModal = () => {
    setIsCreateModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsCreateModalOpen(false);
  };

  const handleServiceCreated = () => {
    dispatch(getServicesAction());
  };

  const handleEditService = (serviceId: number) => {
    const service = services.find((s) => s.id === serviceId);
    if (service) {
      setSelectedService(service);
      setIsUpdateModalOpen(true);
    }
    handleMenuClose();
  };

  const handleDeleteService = (serviceId: number) => {
    const service = services.find((s) => s.id === serviceId);
    if (service) {
      setSelectedService(service);
      setIsDeleteDialogOpen(true);
    }
    handleMenuClose();
  };

  const handleCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
    setSelectedService(null);
  };

  const handleCloseDeleteDialog = () => {
    setIsDeleteDialogOpen(false);
    setSelectedService(null);
  };

  const handleServiceUpdated = () => {
    dispatch(getServicesAction());
  };

  const handleServiceDeleted = () => {
    dispatch(getServicesAction());
  };

  const handleViewSlots = (service: Service) => {
    setSelectedService(service);
    setIsSlotsModalOpen(true);
  };

  const handleCloseSlotsModal = () => {
    setIsSlotsModalOpen(false);
    setSelectedService(null);
  };

  const getCategoryColor = (category: Category) => {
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

  return (
    <Container maxWidth="lg" className="py-8">
      <Paper className="p-6 rounded-lg shadow-lg mb-6">
        <Box className="flex justify-between items-center">
          <Box>
            <Typography variant="h4" className="font-bold text-gray-900 mb-2">
              Provider Dashboard
            </Typography>
            {user && (
              <Typography variant="h6" className="text-gray-600">
                Welcome back, Dr. {user.name}!
              </Typography>
            )}
          </Box>

          <Button
            variant="outlined"
            color="error"
            startIcon={<LogoutOutlined />}
            onClick={handleSignOut}
            sx={{
              borderRadius: "0.5rem",
              textTransform: "none",
              fontWeight: 600,
              borderColor: "#ef4444",
              color: "#ef4444",
              "&:hover": {
                borderColor: "#dc2626",
                backgroundColor: "#fef2f2",
              },
            }}
          >
            Sign Out
          </Button>
        </Box>
      </Paper>

      <Paper className="p-6 rounded-lg shadow-lg">
        <Box className="flex justify-between items-center mb-6">
          <Box className="flex items-center gap-2">
            <LocalHospital className="text-blue-600" />
            <Typography variant="h5" className="font-semibold text-gray-900">
              My Services
            </Typography>
            <Chip label={services.length} size="small" color="primary" />
          </Box>

          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpenCreateServiceModal}
            sx={{
              backgroundColor: "#3b82f6",
              "&:hover": { backgroundColor: "#2563eb" },
              borderRadius: "0.5rem",
              textTransform: "none",
              fontWeight: 600,
              px: 3,
            }}
          >
            Create Service
          </Button>
        </Box>

        {services.length === 0 ? (
          <Box className="text-center py-12">
            <LocalHospital sx={{ fontSize: 64, color: "#d1d5db", mb: 2 }} />
            <Typography variant="h6" className="text-gray-500 mb-2">
              No services yet
            </Typography>
            <Typography variant="body2" className="text-gray-400 mb-4">
              Create your first service to start accepting bookings
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleOpenCreateServiceModal}
              sx={{
                backgroundColor: "#3b82f6",
                "&:hover": { backgroundColor: "#2563eb" },
              }}
            >
              Create Your First Service
            </Button>
          </Box>
        ) : (
          <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Box key={service.id}>
                <Card
                  className="h-full transition-all duration-300 hover:shadow-lg cursor-pointer"
                  onClick={() => handleViewSlots(service)}
                  sx={{
                    borderRadius: "0.75rem",
                    border: "1px solid #e5e7eb",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: "0 10px 25px -3px rgba(0, 0, 0, 0.1)",
                    },
                  }}
                >
                  <CardContent className="p-4">
                    <Box className="flex justify-between items-start mb-3">
                      <Chip
                        label={service.category}
                        size="small"
                        sx={{
                          backgroundColor: getCategoryColor(service.category),
                          color: "white",
                          fontWeight: 600,
                        }}
                      />
                      <IconButton
                        size="small"
                        onClick={(e) => handleMenuClick(e, service.id)}
                      >
                        <MoreVert />
                      </IconButton>
                    </Box>

                    <Typography
                      variant="h6"
                      className="font-semibold mb-2 text-gray-900"
                    >
                      {service.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      className="text-gray-600 mb-3 line-clamp-3"
                    >
                      {service.description}
                    </Typography>

                    <Box className="flex items-center gap-1 mb-3">
                      <AttachMoney
                        className="text-green-600"
                        fontSize="small"
                      />
                      <Typography
                        variant="h6"
                        className="font-bold text-green-600"
                      >
                        ${service.price}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            ))}
          </Box>
        )}

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          slotProps={{
            paper: {
              sx: { borderRadius: "0.5rem", mt: 1 },
            },
          }}
        >
          <MenuItem
            onClick={() =>
              selectedServiceId && handleEditService(selectedServiceId)
            }
          >
            <Edit fontSize="small" className="mr-2" />
            Edit Service
          </MenuItem>
          <MenuItem
            onClick={() =>
              selectedServiceId && handleDeleteService(selectedServiceId)
            }
            sx={{ color: "#ef4444" }}
          >
            <Delete fontSize="small" className="mr-2" />
            Delete Service
          </MenuItem>
        </Menu>
      </Paper>

      <CreateServiceModal
        open={isCreateModalOpen}
        onClose={handleCloseModal}
        onServiceCreated={handleServiceCreated}
      />

      <UpdateServiceModal
        open={isUpdateModalOpen}
        onClose={handleCloseUpdateModal}
        onServiceUpdated={handleServiceUpdated}
        service={selectedService}
      />

      <DeleteServiceDialog
        open={isDeleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        onServiceDeleted={handleServiceDeleted}
        service={selectedService}
      />

      <ServiceSlotsModal
        open={isSlotsModalOpen}
        onClose={handleCloseSlotsModal}
        service={selectedService}
      />
    </Container>
  );
};

export default Dashboard;
