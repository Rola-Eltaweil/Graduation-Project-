export const BaseURL = "http://localhost:4000";

export const Endpoints = {
  registerStudent: {
    url: `${BaseURL}/api/student/addStudent`,
  },
  registerReceptions: {
    url: `${BaseURL}/api/Receptions/registerReceptions`,
  },
  getallReceptions: {
    url: `${BaseURL}/api/Receptions/getallReceptions`,
  },
  registerDoctor: {
    url: `${BaseURL}/api/doctor/addDoctor`,
  },

  Getallstudents: {
    url: `${BaseURL}/api/student/allstudents`,
  },
  searchstudenId: {
    url: `${BaseURL}/api/student/searchbystudentId`,
  },
  searchpatientbyId: {
    url: `${BaseURL}/api/patient/searchbyId`,
  },
  searchbyReceptionId: {
    url: `${BaseURL}/api/Receptions/searchbyReceptionId`,
  },
  searchbycourseId: {
    url: `${BaseURL}/api/course/serchbycourseId`,
  },
  searchbydoctorId: {
    url: `${BaseURL}/api/doctor/searchbydoctorId`,
  },
  loginAdmin: {
    url: `${BaseURL}/api/admin/login`,
  },
  Getpatients: {
    url: `${BaseURL}/api/patient/getallpatients`,
  },
  GetpatientsAdmin: {
    url: `${BaseURL}/api/patient/Getpatientsbyadmin`,
  },
  limitpatients: {
    url: `${BaseURL}/api/patient/getlimit`,
  },
  limitpatientsAdmin: {
    url: `${BaseURL}/api/patient/getlimitAdmin`,
  },
  getpatientbyId: {
    url: `${BaseURL}/api/patient`,
  },
  updatepatient: {
    url: `${BaseURL}/api/patient/update`,
  },
  Deletepatient: {
    url: `${BaseURL}/api/patient/deletepatient`,
  },

  GetallDoctors: {
    url: `${BaseURL}/api/doctor/doctors`,
  },
  Getallcourses: {
    url: `${BaseURL}/api/course/courses`,
  },
  addcourse: {
    url: `${BaseURL}/api/course/addcourse`,
  },
  GetAdminDetails: {
    url: `${BaseURL}/api/admin/adminDetails`,
  },
  UploadImage: {
    url: `${BaseURL}/api/admin/uploadImage`,
  },
  SaveProfileImage: {
    url: `${BaseURL}/api/admin/saveProfileImage`,
  },
  editdetails: {
    url: `${BaseURL}/api/admin/editdetails`,
  },
  logout: {
    url: `${BaseURL}/api/admin/logout`,
  },
  getoneStudent: {
    url: `${BaseURL}/api/student/getone`,
  },
  UpdateStudentDetails: {
    url: `${BaseURL}/api/student/update`,
  },
  Deletestudent: {
    url: `${BaseURL}/api/student/delete`,
  },
  getondoctor: {
    url: `${BaseURL}/api/doctor/getone`,
  },
  UpdateDoctorDetails: {
    url: `${BaseURL}/api/doctor/update`,
  },
  deleteDoctor: {
    url: `${BaseURL}/api/doctor/delete`,
  },
  getoncourse: {
    url: `${BaseURL}/api/course/getone`,
  },
  UpdatecourseDetails: {
    url: `${BaseURL}/api/course/update`,
  },
  deletecourse: {
    url: `${BaseURL}/api/course/delete`,
  },
  getonReception: {
    url: `${BaseURL}/api/Receptions/getone`,
  },
  UpdateReceptionDetails: {
    url: `${BaseURL}/api/Receptions/update`,
  },
  deleteReceptions: {
    url: `${BaseURL}/api/Receptions/delete`,
  },
  getAllStudents: {
    url: `${BaseURL}/api/student/students`,
  },
  getStudentGrades: { url: `${BaseURL}/api/student` },
};
