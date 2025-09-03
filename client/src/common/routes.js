export const BaseURL = "http://localhost:4000";

export const Endpoint = {
  create_patient: {
    url: `${BaseURL}/api/patient/addpatient`,
  },
  loginDoctor: {
    url: `${BaseURL}/api/doctor/login`,
  },
  UploadImage: {
    url: `${BaseURL}/api/patient/uploadImage`,
  },
  UploadImageStudent: {
    url: `${BaseURL}/api/student/uploadImage`,
  },
  DeleteImagecloudinary: {
    url: `${BaseURL}/api/patient/DeleteImagecloudinary`,
  },
  Getallpatient: {
    url: `${BaseURL}/api/patient/getallpatients`,
  },
  searchbypatientId: {
    url: `${BaseURL}/api/patient/searchbyId`,
  },
  limitpatients: {
    url: `${BaseURL}/api/patient/getlimit`,
  },
  updatepatient: {
    url: `${BaseURL}/api/patient/update`,
  },
  getpatienById: {
    url: `${BaseURL}/api/patient`,
  },
  Deletpateine: {
    url: `${BaseURL}/api/patient/deletepatient`,
  },
  logout: {
    url: `${BaseURL}/api/doctor/logout`,
  },
  doctorDeatils: {
    url: `${BaseURL}/api/doctor/doctorDetails`,
  },
  loginstudent: {
    url: `${BaseURL}/api/student/loginstudent`,
  },
  findbyacadmicyear: {
    url: `${BaseURL}/api/patient/findbyacadmicyear`,
  },
  GetstudentDetails: {
    url: `${BaseURL}/api/student/GetstudentDetails`,
  },
  addpatientcase: {
    url: `${BaseURL}/api/patientCase/addpatientcase`,
  },
  getBookedPatientsByStudent: {
    url: `${BaseURL}/api/patientCase/getBookedPatientsByStudent`,
  },
  cancelPatientCase: {
    url: `${BaseURL}/api/patientCase/cancelPatientCase`,
  },
  getLast5PatientCasesForDoctor: {
    url: `${BaseURL}/api/patientCase/getLast5PatientCasesForDoctor`,
  },
  GetbypatientcasebyId: {
    url: `${BaseURL}/api/patientCase/GetpatientcaseById`,
  },
  SearchpatientcasebyId: {
    url: `${BaseURL}/api/patientCase/searchstudentbyId`,
  },
  addReport: {
    url: `${BaseURL}/api/Report/addreport`,
  },
  Checksubmit: {
    url: `${BaseURL}/api/Report/Checksubmit`,
  },
  Getallcourses: {
    url: `${BaseURL}/api/course/courses`,
  },
  addAnnoncment: {
    url: `${BaseURL}/api/Anonncment/addAnnoncment`,
  },
  getallAnnoncmentbystudentCourse: {
    url: `${BaseURL}/api/Anonncment/announcements/student`,
  },
  getstudentreport: {
    url: `${BaseURL}/api/Report/getstudentreport`,
  },
  deleteReport: {
    url: `${BaseURL}/api/Report/delete`,
  },
  allNotification: {
    url: `${BaseURL}/api/Notification/allNotification`,
  },
  getoneStudent: {
    url: `${BaseURL}/api/student/getone`,
  },
  countReportsInLastWeek: {
    url: `${BaseURL}/api/Report/countReportsInLastWeek`,
  },
  countReportsToday: {
    url: `${BaseURL}/api/Report/countReportsToday`,
  },
  unreadNotification: {
    url: `${BaseURL}/api/Notification/unread-count`,
  },
  markAllNotificationsRead: {
    url: `${BaseURL}/api/Notification/mark-all-read`,
  },
  GetallcourseDoctor: {
    url: `${BaseURL}/api/course/getDoctorCourses`,
  },
  searchstudenId: {
    url: `${BaseURL}/api/student/searchbystudentId`,
  },
  searchbystudentId: {
    url: `${BaseURL}/api/patientcase/student/by-id`,
  },
  getDoctorAnnouncements: {
    url: `${BaseURL}/api/Anonncment/doctor`,
  },
  updateAnnouncement: {
    url: `${BaseURL}/api/Anonncment/update`,
  },
  uploadDoctorImage: {
    url: `${BaseURL}/api/doctor/uploadImage`,
  },
  deleteAnnouncement: {
    url: `${BaseURL}/api/Anonncment/delete`,
  },
  getCasesByLocation: {
    url: `${BaseURL}/api/patientCase/by-location`,
  },
};