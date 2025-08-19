import React, { useState, useRef } from "react";
import { Box, Button, Typography, IconButton, Avatar } from "@mui/material";
import { CloudUpload, Delete, PhotoCamera } from "@mui/icons-material";
import Toast from "./Toast";

interface ImageUploadProps {
  onImageSelect: (file: File | null) => void;
  currentImage?: string;
  disabled?: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  onImageSelect,
  currentImage,
  disabled = false,
}) => {
  const [preview, setPreview] = useState<string | null>(currentImage || null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      Toast.error("Please select a valid image file");
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      Toast.error("Image size should be less than 5MB");
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    onImageSelect(file);
  };

  const handleRemoveImage = () => {
    setPreview(null);
    onImageSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClick = () => {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  };

  return (
    <Box className="flex flex-col items-center gap-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        style={{ display: "none" }}
        disabled={disabled}
      />

      {/* Image Preview */}
      {preview && (
        <Box className="relative">
          <Avatar
            src={preview}
            alt="Service Image"
            sx={{
              width: 120,
              height: 120,
              border: "2px solid #e5e7eb",
            }}
          />
          {!disabled && (
            <IconButton
              onClick={handleRemoveImage}
              sx={{
                position: "absolute",
                top: -8,
                right: -8,
                backgroundColor: "#ef4444",
                color: "white",
                "&:hover": {
                  backgroundColor: "#dc2626",
                },
                width: 32,
                height: 32,
              }}
            >
              <Delete fontSize="small" />
            </IconButton>
          )}
        </Box>
      )}

      {/* Upload Button */}
      {!preview && (
        <Button
          variant="outlined"
          component="span"
          onClick={handleClick}
          disabled={disabled}
          startIcon={<CloudUpload />}
          sx={{
            border: "2px dashed #d1d5db",
            borderRadius: "0.75rem",
            padding: "1rem 2rem",
            textTransform: "none",
            color: "#6b7280",
            "&:hover": {
              borderColor: "#3b82f6",
              backgroundColor: "#f8fafc",
            },
          }}
        >
          Upload Service Image
        </Button>
      )}

      {/* Change Image Button */}
      {preview && !disabled && (
        <Button
          variant="outlined"
          onClick={handleClick}
          disabled={disabled}
          startIcon={<PhotoCamera />}
          sx={{
            borderRadius: "0.5rem",
            textTransform: "none",
            borderColor: "#d1d5db",
            color: "#6b7280",
            "&:hover": {
              borderColor: "#3b82f6",
              backgroundColor: "#f8fafc",
            },
          }}
        >
          Change Image
        </Button>
      )}

      <Typography variant="caption" className="text-gray-500 text-center">
        Supported formats: JPG, JPEG, PNG, GIF, WEBP (Max 5MB)
      </Typography>
    </Box>
  );
};

export default ImageUpload;
