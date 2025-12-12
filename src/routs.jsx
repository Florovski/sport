import React from "react";
import { Route, Routes } from "react-router-dom";
import Landing from "./pages/landing";
import Trainers from "./pages/trainers";
import News from "./pages/news";
import Reg from "./pages/reg";
import Auth from "./pages/auth";
import Acc from "./pages/personalAccount";
import Programs from "./pages/programs";
import Booking from "./pages/booking";
import PrivateRoute from "./components/route/PrivateRoute";
import BookingsAdmin from "./components/admin/BookingsAdmin";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/trainers" element={<Trainers />} />
    <Route path="/booking/:trainerId" element={<Booking />} />
    <Route path="/news" element={<News />} />
    <Route path="/reg" element={<Reg />} />
    <Route path="/auth" element={<Auth />} />
    <Route path="/programs" element={<Programs />} />
    <Route
      path="/personalAccount"
      element={
        <PrivateRoute>
          <Acc />
        </PrivateRoute>
      }
    />
    <Route
      path="/admin/bookings"
      element={
        <PrivateRoute>
          <BookingsAdmin />
        </PrivateRoute>
      }
    />
  </Routes>
);

export default AppRoutes;
