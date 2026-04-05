import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Dashboard from "./pages/Dashboard";
import RegisterDevice from "./pages/RegisterDevice";
import ProtectedRoute from "./components/ProtectedRoute";
import Devices from "./pages/Devices";
import SystemConfig from "./pages/SystemConfig";
import Logs from "./pages/logs";
import ForestOfficers from "./pages/ForestOfficers";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Login />} />

        {/* Protected Admin Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        

    <Route
      path="/officers"
       element={
       <ProtectedRoute>
          <ForestOfficers />
       </ProtectedRoute>
     }
   />

        <Route
          path="/devices"
          element={
            <ProtectedRoute>
              <Devices />
            </ProtectedRoute>
          }
        />

        <Route
          path="/devices/register"
          element={
            <ProtectedRoute>
              <RegisterDevice />
            </ProtectedRoute>
          }
        />



        <Route
          path="/logs"
          element={
            <ProtectedRoute>
              <Logs />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
