# 🎨 Medica Frontend

A modern, responsive React application for the Medica medical booking system. Built with TypeScript, Material-UI, and Redux Toolkit.

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
cd Front/Medica
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

## 🛠️ Tech Stack

- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Material-UI (MUI)** - Professional UI components
- **Tailwind CSS** - Utility-first CSS framework
- **Redux Toolkit** - State management
- **React Router v7** - Client-side routing
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Notistack** - Toast notifications

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── form/            # Form components
│   ├── layout/          # Layout components
│   ├── routing/         # Route protection components
│   └── ui/              # General UI components
├── context/             # React context providers
├── dtos/                # Data transfer objects
├── hooks/               # Custom React hooks
├── router/              # Route configuration
├── store/               # Redux store configuration
│   ├── auth/            # Authentication state
│   ├── bookings/        # Bookings state
│   ├── services/        # Services state
│   └── slots/           # Slots state
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
├── views/               # Page components
│   ├── auth/            # Authentication pages
│   ├── bookings/        # Booking management pages
│   ├── dashboard/       # Dashboard pages
│   ├── home/            # Home page
│   └── layouts/         # Layout wrappers
├── App.tsx              # Main App component
├── main.tsx             # Application entry point
└── index.css            # Global styles
```

## 🎯 Key Features

### Authentication

- **Login/Signup**: User authentication with JWT
- **Role-based Routing**: Different interfaces for patients and providers
- **Protected Routes**: Secure access to authenticated pages
- **Auto-logout**: Automatic logout on token expiration

### Service Management

- **Service Browsing**: View all available medical services
- **Search & Filter**: Find services by name, description, or category
- **Service Creation**: Providers can create new services
- **Image Upload**: Upload service images with preview
- **Service Updates**: Edit existing services

### Booking System

- **Slot Selection**: Choose available time slots
- **Booking Creation**: Book appointments with providers
- **Booking Management**: View and manage bookings
- **Booking Cancellation**: Cancel appointments

### UI/UX Features

- **Responsive Design**: Works on all device sizes
- **Material Design**: Professional and modern interface
- **Loading States**: Smooth loading indicators
- **Error Handling**: User-friendly error messages
- **Toast Notifications**: Success and error feedback

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:4000
VITE_APP_NAME=Medica
```

### API Configuration

The application uses Axios for API calls. Configuration is in `src/utils/axios.ts`:

```typescript
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor for adding auth token
API.interceptors.request.use((config) => {
  const token = getCookie("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

## 📱 Component Architecture

### Form Components

- **FormInput**: Reusable text input with validation
- **FormSelect**: Dropdown select component
- **PasswordInput**: Password field with show/hide toggle
- **ImageUpload**: File upload with preview

### UI Components

- **BookingModal**: Modal for creating bookings
- **CreateServiceModal**: Modal for creating services
- **UpdateServiceModal**: Modal for updating services
- **Toast**: Notification system
- **Loader**: Loading spinner
- **LoadingButton**: Button with loading state

### Layout Components

- **ProtectedRoute**: Route protection wrapper
- **RoleRedirect**: Role-based navigation
- **PublicRoutes**: Public route wrapper

## 🎨 Styling

### Material-UI + Tailwind CSS

The application uses a combination of Material-UI components and Tailwind CSS utilities:

```typescript
// Material-UI component with Tailwind classes
<Button
  variant="contained"
  className="bg-blue-600 hover:bg-blue-700 rounded-lg"
  sx={{
    textTransform: "none",
    fontWeight: 600,
  }}
>
  Book Now
</Button>
```

### Custom Theme

Custom Material-UI theme configuration in `src/App.tsx`:

```typescript
const theme = createTheme({
  palette: {
    primary: {
      main: "#3b82f6",
    },
    secondary: {
      main: "#8b5cf6",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});
```

## 🔄 State Management

### Redux Store Structure

```typescript
interface RootState {
  auth: {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
  };
  service: {
    services: Service[];
    loading: boolean;
    error: string | null;
  };
  bookings: {
    bookings: Booking[];
    loading: boolean;
    error: string | null;
  };
  slots: {
    slots: Slot[];
    loading: boolean;
    error: string | null;
  };
}
```

### Async Actions

All API calls are handled through Redux Toolkit's `createAsyncThunk`:

```typescript
export const getServicesAction = createAsyncThunk(
  "services/getServices",
  async (_, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await API.get("/services");
      return fulfillWithValue(response.data);
    } catch (error) {
      return rejectWithValue({ message: "Failed to fetch services" });
    }
  }
);
```

## 🧪 Testing

### Running Tests

```bash
npm run test          # Run tests
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Run tests with coverage
```

### Testing Strategy

- **Unit Tests**: Test individual components and functions
- **Integration Tests**: Test component interactions
- **E2E Tests**: Test complete user workflows

## 📦 Build & Deployment

### Development

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Production Build

```bash
npm run build
```

The build output will be in the `dist` folder, ready for deployment.

### Deployment Options

- **Vercel**: Connect your repository for automatic deployments
- **Netlify**: Drag and drop the `dist` folder
- **AWS S3**: Upload the `dist` folder to S3
- **GitHub Pages**: Deploy using GitHub Actions

## 🔍 Performance Optimization

### Code Splitting

- Route-based code splitting with React Router
- Lazy loading of components
- Dynamic imports for heavy components

### Image Optimization

- Responsive images with proper sizing
- Lazy loading for images
- WebP format support

### Bundle Optimization

- Tree shaking for unused code
- Minification and compression
- Vendor chunk splitting

## 🐛 Debugging

### Development Tools

- **React Developer Tools**: Component inspection
- **Redux DevTools**: State management debugging
- **Network Tab**: API call monitoring

### Common Issues

1. **CORS Errors**: Ensure backend CORS is configured
2. **Authentication Issues**: Check token storage and expiration
3. **Image Loading**: Verify image paths and backend static serving

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Material-UI Documentation](https://mui.com/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

## 🤝 Contributing

1. Follow the existing code style
2. Add TypeScript types for new features
3. Write tests for new components
4. Update documentation for API changes
5. Use conventional commit messages

---

**Built with modern React best practices for optimal performance and developer experience**
