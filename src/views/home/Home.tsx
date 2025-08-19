import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import {
  Button,
  Box,
  Typography,
  Paper,
  Container,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
} from "@mui/material";
import { LogoutOutlined, Search, FilterList } from "@mui/icons-material";
import type { AppDispatch, RootState } from "../../store";
import { authSlice } from "../../store/auth/auth.reducer";
import { getServicesAction } from "../../store/services/service.action";
import Toast from "../../components/ui/Toast";
import BookingModal from "../../components/ui/BookingModal";
import type { Category } from "../../types/service.types";
import type { Service } from "../../types/service.types";

const Home: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const { services, loading } = useSelector(
    (state: RootState) => state.service
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">(
    "All"
  );
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Fetch services on component mount
  useEffect(() => {
    dispatch(getServicesAction());
  }, [dispatch]);

  // Filter services based on search term and category
  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesSearch =
        service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || service.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [services, searchTerm, selectedCategory]);

  // Get unique categories from services
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(services.map((service) => service.category)),
    ];
    return uniqueCategories;
  }, [services]);

  const handleSignOut = () => {
    dispatch(authSlice.actions.signOut());
    Toast.success("Signed out successfully");
    navigate("/login");
  };

  const handleBookNow = (service: Service) => {
    setSelectedService(service);
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
    setSelectedService(null);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EGP",
    }).format(price);
  };

  const getCategoryColor = (category: Category) => {
    switch (category) {
      case "Dentistry":
        return "#3b82f6"; // blue
      case "Cardiology":
        return "#ef4444"; // red
      case "Neurology":
        return "#8b5cf6"; // purple
      default:
        return "#6b7280"; // gray
    }
  };

  return (
    <>
      <Container maxWidth="lg" className="py-8">
        {/* Header */}
        <Box className="flex justify-between items-center mb-8">
          <Box>
            <Typography variant="h4" className="font-bold text-gray-900 mb-2">
              Available Services
            </Typography>
            {user && (
              <Typography variant="h6" className="text-gray-600">
                Welcome back, {user.name}!
              </Typography>
            )}
          </Box>

          <Box className="flex gap-3">
            <Button
              component={Link}
              to="/bookings"
              variant="outlined"
              sx={{
                borderRadius: "0.5rem",
                textTransform: "none",
                fontWeight: 600,
                borderColor: "#3b82f6",
                color: "#3b82f6",
                "&:hover": {
                  borderColor: "#2563eb",
                  backgroundColor: "#eff6ff",
                },
              }}
            >
              My Bookings
            </Button>
            <Button
              variant="outlined"
              color="error"
              startIcon={<LogoutOutlined />}
              onClick={handleSignOut}
              className="hover:bg-red-50"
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
        </Box>

        {/* Search and Filter Section */}
        <Paper className="p-6 mb-8 rounded-lg shadow-sm">
          <Typography
            variant="h6"
            className="font-semibold mb-4 flex items-center"
          >
            <FilterList className="mr-2" />
            Search & Filter Services
          </Typography>

          <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TextField
              fullWidth
              label="Search services..."
              variant="outlined"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <Search className="text-gray-400 mr-2" />,
              }}
              placeholder="Search by service name or description..."
            />

            <FormControl fullWidth variant="outlined">
              <InputLabel>Category</InputLabel>
              <Select
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(e.target.value as Category | "All")
                }
                label="Category"
              >
                <MenuItem value="All">All Categories</MenuItem>
                {categories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {category}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          {/* Results Summary */}
          <Box className="mt-4 flex justify-between items-center">
            <Typography variant="body2" className="text-gray-600">
              Showing {filteredServices.length} of {services.length} services
            </Typography>

            {(searchTerm || selectedCategory !== "All") && (
              <Button
                variant="text"
                size="small"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
                sx={{ textTransform: "none" }}
              >
                Clear filters
              </Button>
            )}
          </Box>
        </Paper>

        {/* Services Grid */}
        {loading ? (
          <Box className="flex justify-center items-center py-12">
            <CircularProgress />
          </Box>
        ) : filteredServices.length === 0 ? (
          <Paper className="p-12 text-center rounded-lg">
            <Typography variant="h6" className="text-gray-500 mb-2">
              No services found
            </Typography>
            <Typography variant="body2" className="text-gray-400">
              {searchTerm || selectedCategory !== "All"
                ? "Try adjusting your search or filter criteria"
                : "No services are currently available"}
            </Typography>
          </Paper>
        ) : (
          <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <Card
                key={service.id}
                className="h-full hover:shadow-lg transition-shadow duration-300"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                <Box
                  sx={{
                    height: 200,
                    width: "100%",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  {service.image ? (
                    <CardMedia
                      component="img"
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                      image={`http://localhost:4000${service.image}`}
                      alt={service.title}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        width: "100%",
                        height: "100%",
                        backgroundColor: "#f3f4f6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography variant="body2" color="textSecondary">
                        No Image
                      </Typography>
                    </Box>
                  )}
                </Box>
                <CardContent
                  className="flex flex-col p-3"
                  sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    minHeight: 140,
                  }}
                >
                  <Box className="flex justify-between items-start mb-2">
                    <Typography
                      variant="h6"
                      className="font-semibold line-clamp-2 flex-1 mr-2"
                    >
                      {service.title}
                    </Typography>
                    <Chip
                      label={service.category}
                      size="small"
                      sx={{
                        backgroundColor: getCategoryColor(service.category),
                        color: "white",
                        fontWeight: 600,
                        flexShrink: 0,
                      }}
                    />
                  </Box>

                  <Typography
                    variant="body2"
                    className="text-gray-600 mb-3 flex-grow line-clamp-3"
                  >
                    {service.description}
                  </Typography>

                  <Box className="flex justify-between items-center mt-auto">
                    <Typography
                      variant="h6"
                      className="font-bold text-green-600"
                    >
                      {formatPrice(service.price)}
                    </Typography>
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => handleBookNow(service)}
                      sx={{
                        backgroundColor: "#3b82f6",
                        "&:hover": { backgroundColor: "#2563eb" },
                        textTransform: "none",
                        fontWeight: 600,
                        flexShrink: 0,
                      }}
                    >
                      Book Now
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Container>

      {/* Booking Modal */}
      <BookingModal
        open={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        service={selectedService}
      />
    </>
  );
};

export default Home;
