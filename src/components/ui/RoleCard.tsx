import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import { LocalHospital, Person } from "@mui/icons-material";

interface RoleCardProps {
  role: "Patient" | "Provider";
  selected: boolean;
  onClick: () => void;
  className?: string;
}

const RoleCard: React.FC<RoleCardProps> = ({
  role,
  selected,
  onClick,
  className = "",
}) => {
  const isPatient = role === "Patient";

  return (
    <Card
      onClick={onClick}
      className={`cursor-pointer transition-all duration-300 hover:scale-105 ${className}`}
      sx={{
        border: selected ? "2px solid #3b82f6" : "2px solid #e5e7eb",
        backgroundColor: selected ? "#eff6ff" : "#ffffff",
        borderRadius: "1rem",
        boxShadow: selected
          ? "0 10px 25px -3px rgba(59, 130, 246, 0.3)"
          : "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        "&:hover": {
          borderColor: "#3b82f6",
          boxShadow: "0 10px 25px -3px rgba(59, 130, 246, 0.2)",
        },
      }}
    >
      <CardContent className="text-center p-6">
        <Box className="mb-4">
          {isPatient ? (
            <Person
              sx={{
                fontSize: 48,
                color: selected ? "#3b82f6" : "#6b7280",
              }}
            />
          ) : (
            <LocalHospital
              sx={{
                fontSize: 48,
                color: selected ? "#3b82f6" : "#6b7280",
              }}
            />
          )}
        </Box>
        <Typography
          variant="h6"
          className="font-semibold mb-2"
          sx={{
            color: selected ? "#3b82f6" : "#374151",
          }}
        >
          {role}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: selected ? "#3b82f6" : "#6b7280",
          }}
        >
          {isPatient
            ? "Book appointments and manage your health"
            : "Provide medical services and manage patients"}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default RoleCard;
