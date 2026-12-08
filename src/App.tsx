import { BrowserRouter, Routes, Route } from "react-router";
import Index from "./pages/Index";
import AdminLogin from "./pages/AdminLogin";
import AdminBookings from "./pages/admin/AdminBookings";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/AdminLayout";
import AdminSchedule from "./pages/admin/AdminSchedule";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminBookings />} />
          <Route path="schedule" element={<AdminSchedule />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
