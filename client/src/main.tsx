import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import App from "./App";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Trip from "./pages/Trip";
import CreateTrip from "./pages/CreateTrip";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Account from "./pages/Account";
import EditTrip from "./pages/EditTrip";
import UserSearch from "./pages/UserSearch";

export default function Main() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<Layout><ProtectedRoute><Dashboard /></ProtectedRoute></Layout>} path="/app" />
        <Route element={<Layout><ProtectedRoute><Profile /></ProtectedRoute></Layout>} path="/u/:handle" />
        <Route element={<Layout><ProtectedRoute><Account /></ProtectedRoute></Layout>} path="/account" />
        <Route element={<Layout><ProtectedRoute><UserSearch /></ProtectedRoute></Layout>} path="/search" />
        <Route element={<Layout><ProtectedRoute><CreateTrip /></ProtectedRoute></Layout>} path="/trip/new" />
        <Route element={<Layout><ProtectedRoute><Trip /></ProtectedRoute></Layout>} path="/trip/:id" />
        <Route element={<Layout><ProtectedRoute><EditTrip /></ProtectedRoute></Layout>} path="/trip/:id/edit" />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}