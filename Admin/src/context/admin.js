import { createContext, useState } from "react";
import { GetData } from "../utils/Api";
import { Endpoints } from "../common/Api";

export const Admincontext = createContext(null);

export const AdminProvider = ({ children }) => {
  const [Admin, setAdmin] = useState([]);
  const [login, setlogin] = useState(false);
  const [openDialogGrades, setopenDialogGrades] = useState(false);
  const [openEditStudent, setopenEditStudent] = useState(false);
  const [openEditcourse, setopenEditcourse] = useState(false);
  const [openEditReceptions, setopenEditReceptions] = useState(false);
  const [openEditDoctor, setopenEditDoctor] = useState(false);
  const [StudentId, setStudentId] = useState('');
  const [doctorId, setdoctorId] = useState("");
  const [courseId, setcourseId] = useState('');
  const [ReceptionId, setReceptionId] = useState("");
  const [students, setStudents] = useState([]);
  const [doctors, setdoctors] = useState([]);
  const [courses, setcourses] = useState([]);
  const [Receptions, setReceptions] = useState([]);
  const [StudentIdGrade, setStudentIdGrade] = useState(null);
  const [studentGrades, setStudentGrades] = useState(null);
  const [studentInfo, setStudentInfo] = useState(null);

  const GetAdminDetails = async () => {
    try {
      const getAdmindetails = await GetData(Endpoints.GetAdminDetails.url, {
        withCredentials: true,
      });
      if (getAdmindetails) {
        setAdmin(getAdmindetails?.data?.data[0]);
        setlogin(true);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const GetAllDoctors = async () => {
    try {
      const res = await GetData(Endpoints.GetallDoctors.url, {
        withCredentials: true,
      });
      if (res) setdoctors(res.data.message);
    } catch (err) {
      console.log(err);
    }
  };

  const GetAllReceptions = async () => {
    try {
      const res = await GetData(Endpoints.getallReceptions.url, {
        withCredentials: true,
      });
      if (res) {
        setReceptions(res?.data?.message);
      }
        
    } catch (err) {
      console.log(err);
    }
  };
  const GetAllcourses = async () => {
    try {
      const res = await GetData(Endpoints.Getallcourses.url, {
        withCredentials: true,
      });
      if (res) setcourses(res.data.message);
      console.log(res, "all courses");
    } catch (err) {
      console.log(err);
    }
  };

  const GetAll = async () => {
    try {
      const res = await GetData(Endpoints.Getallstudents.url, {
        withCredentials: true,
      });
      if (res){
        setStudents(res?.data?.data);
      } 
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Admincontext.Provider
      value={{
        Admin,
        setAdmin,
        GetAdminDetails,
        GetAllDoctors,
        login,
        setlogin,
        openDialogGrades,
        setopenDialogGrades,
        openEditStudent,
        setopenEditStudent,
        openEditcourse,
        setopenEditcourse,
        openEditReceptions,
        setopenEditReceptions,
        openEditDoctor,
        setopenEditDoctor,
        setStudentId,
        StudentId,
        GetAllReceptions,
        GetAllcourses,
        GetAll,
        students,
        setStudents,
        doctors,
        setdoctors,
        courses,
        setcourses,
        Receptions,
        setReceptions,
        doctorId,
        setdoctorId,
        courseId,
        setcourseId,
        ReceptionId,
        setReceptionId,
        StudentIdGrade,
        setStudentIdGrade,
        studentGrades,
        setStudentGrades,
        setStudentInfo,
        studentInfo,
      }}
    >
      {children}
    </Admincontext.Provider>
  );
};
