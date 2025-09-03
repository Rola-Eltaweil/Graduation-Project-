import React from 'react'
import { Routes , Route} from 'react-router-dom'
import Home from '../pages/Home'
import Pagenotfound from '../pages/Notfound/Pagenotfound'
import Login from '../pages/Auth/Student/LoginStudent'
import Reception from '../pages/Receptions/Reception'
import AddStatus from '../pages/Receptions/AddStatus'
import HomeDashboard from '../pages/Receptions/HomeDashboard'
import LoginasDoctor from '../pages/Auth/Doctors/Login'
import StudentDashboard from '../pages/StudentsDashboard'
import HomeStudent from '../pages/StudentsDashboard/Home'
import Datapatient from '../pages/StudentsDashboard/Datapatient'
import BookMangement from '../pages/StudentsDashboard/BookMangement'
import ReportsMangement from "../pages/StudentsDashboard/Reports/ReportsMangement";
import DoctorDashboard from '../pages/Doctor/DoctorDashboard';
import HomeDoctor from "../pages/Doctor/HomeDoctor";
import LoginStudent from '../pages/Auth/Student/LoginStudent'
import LoginDoctor from '../pages/Auth/Doctors/Login'
import Editpatient from '../pages/Receptions/Editpatient'
import ReportUpload from '../pages/StudentsDashboard/Reports/ReportUpload'
import CreateAnnouncementForm from '../pages/Doctor/AddAnnoncment'
import Notifications from '../pages/StudentsDashboard/Notification'
import Profile from '../pages/StudentsDashboard/Profile'
import DoctorAnnouncementsList from '../pages/Doctor/AllAnoncments'
import DoctorProfile from '../pages/Doctor/DoctorProfile'
import BookMangementLocation from '../pages/StudentsDashboard/BookMangementLocation'

const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/login-doctor" element={<LoginasDoctor />} />

      <Route path="/dashboard/Reception" element={<Reception />}>
        <Route index element={<HomeDashboard />} />
        <Route path="addStatus" element={<AddStatus />} />
        <Route path="editpatient/:IdNumber" element={<Editpatient />} />
      </Route>
      {/* for students  */}
      <Route path="/dashboard/student" element={<StudentDashboard />}>
        <Route index element={<HomeStudent />} />
        <Route path="datapatient/:id" element={<Datapatient />} />
        <Route path="Reports-mangement" element={<ReportsMangement />} />
        <Route path="Booking-mangement" element={<BookMangement />} />
        <Route
          path="Booking-mangement_location"
          element={<BookMangementLocation />}
        />
        <Route path="login" element={<LoginStudent />} />
        <Route path="MyReports" element={<ReportUpload />} />
        <Route path="Notification" element={<Notifications />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="/dashboard/doctor" element={<DoctorDashboard />}>
        <Route index element={<HomeDoctor />} />
        <Route path="datapatient" element={<Datapatient />} />
        <Route path="profile" element={<DoctorProfile />} />
        <Route
          path="Reports-Mangement/:courseId"
          element={<ReportsMangement />}
        />
        <Route path="login" element={<LoginDoctor />} />
        <Route path="addAnnoncment" element={<CreateAnnouncementForm />} />
        <Route path="AllAnoncment" element={<DoctorAnnouncementsList />} />
      </Route>

      <Route path="*" element={<Pagenotfound />} />
    </Routes>
  );
}

export default Routing;
