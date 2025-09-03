import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminDashboard from "../Dashboard/index";
import HomeAdmin from "../Dashboard/Home";
import AddStudent from "../Dashboard/AddStudent";
import Allstudents from "../Dashboard/Sections/Allstudents";
import Login from "../Auth/Admin/Login";
import StatusMangement from "../Dashboard/StatusMangement/StatusMangement";
import Section from "../Dashboard/Sections";
import Courses from "../Dashboard/Courses/index";
import Studentgrades from "../Dashboard/Studentgrades/Studentgrades";
import Profile from "../Dashboard/profile/Profile";
import RedirectIfLoggedIn from "../../components/Wrap/Redirected";
import ProtectedRoute from "../../components/Wrap/ProtectedRoute";


const Routing = () => {
  return (
    <Routes>
      {/* 🔒 صفحة تسجيل الدخول */}
      <Route
        path="/dashboard/admin/login"
        element={
          <RedirectIfLoggedIn>
            <Login />
          </RedirectIfLoggedIn>
        }
      />

      {/* 🔐 مسارات الأدمن المحمية */}
      <Route
        path="/dashboard/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<HomeAdmin />} />
        <Route path="add" element={<AddStudent />} />
        <Route path="StatusMangement" element={<StatusMangement />} />
        <Route path="students" element={<Allstudents />} />
        <Route path="All" element={<Section />} />
        <Route path="courses" element={<Courses />} />
        <Route path="students/grades" element={<Studentgrades />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  );
};

export default Routing;
