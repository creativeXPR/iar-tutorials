import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext";
import { MessageBoxProvider } from "./context/MessageBoxContext";
import ProtectedRoute from "./components/routing/ProtectedRoute";
import HomePage from "./pages/HomePage";
import TutorialPage from "./pages/TutorialPage";
import AuthPage from "./pages/AuthPage";
import AdminPage from "./pages/AdminPage";
import AdminTutorialEditorPage from "./pages/AdminTutorialEditorPage";
import AdminInquiriesPage from "./pages/AdminInquiriesPage";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <MessageBoxProvider>
          <Routes>
            <Route element={<App />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/home" element={<HomePage />} />
              <Route path="/tutorial/:tutorialId" element={<TutorialPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/tutorial/:tutorialId"
                element={
                  <ProtectedRoute>
                    <AdminTutorialEditorPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/tutorial/:tutorialId/inquiries"
                element={
                  <ProtectedRoute>
                    <AdminInquiriesPage />
                  </ProtectedRoute>
                }
              />
            </Route>
          </Routes>
        </MessageBoxProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
