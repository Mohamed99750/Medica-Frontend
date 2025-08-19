import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import store from "./store";
import { Provider } from "react-redux";
import { SnackbarProvider } from "notistack";
import {
  CloseButton,
  SnackbarUtilsConfiguration,
} from "./components/ui/Toast.tsx";
import { AuthProvider } from "./context/AuthContext.tsx";
createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <AuthProvider>
      <SnackbarProvider
        maxSnack={5}
        autoHideDuration={5000}
        action={(key) => <CloseButton id={key} />}
        preventDuplicate={true}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        classes={{ containerRoot: "snackbarProvider" }}
      >
        <App />
        <SnackbarUtilsConfiguration />
      </SnackbarProvider>
    </AuthProvider>
  </Provider>
);
