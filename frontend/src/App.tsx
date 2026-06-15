import {
 BrowserRouter,
 Routes,
 Route
} from "react-router-dom";

import { ToastContainer }
from "react-toastify";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";

import ProtectedRoute
from "./routes/ProtectedRoute";

function App() {

 return (
<>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
      />
  <BrowserRouter>

   <Routes>

    <Route
      path="/login"
      element={<Login />}
    />

    <Route
      path="/register"
      element={<Register />}
    />

    <Route
      path="/"
      element={
       <ProtectedRoute>
        <Dashboard />
       </ProtectedRoute>
      }
    />

    <Route
      path="/leads"
      element={
       <ProtectedRoute>
        <Leads />
       </ProtectedRoute>
      }
    />

   </Routes>

  </BrowserRouter>
</>
 );

}

export default App;