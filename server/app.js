import express from "express";
import connection_db from "./config/Connect.js";
import cors from "cors";

const app = express();
import dotenv from "dotenv";
import morgan from "morgan";
import admin from "./routes/admin.js";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import Patient from "./routes/Patient.js";
import Student from "./routes/Students.js";
import doctor from "./routes/doctor.js";
import Receptions from "./routes/Reception.js";
import Course from "./routes/Course.js";
import PatientCase from "./routes/PatientCase.js";
import Reports from "./routes/Reports.js";
import Announcement from "./routes/Annoncment.js";
import Notification from "./routes/Notification.js";

app.use(morgan("dev"));
dotenv.config();
app.use(express.json());
app.use(cookieParser());
// for security xss
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "same-origin" },
  })
);

connection_db();

const corsOption = {
  origin: [process.env.CLIENT_URL, process.env.ADMIN_URL],
  optionsSuccessStatus: 200,
  credentials: true,
  methods: ["GET", "POST", "OPTIONS", "PUT", "DELETE"],
};
app.use(cors(corsOption));
app.use("/uploads", express.static("Uploads"));

//Routes
app.use("/api/admin", admin);
app.use("/api/patient", Patient);
app.use("/api/student", Student);
app.use("/api/doctor", doctor);
app.use("/api/Receptions", Receptions);
app.use("/api/course", Course);
app.use("/api/patientCase", PatientCase);
app.use("/api/Report", Reports);
app.use("/api/Anonncment", Announcement);
app.use("/api/Notification", Notification);

const port = process.env.PORT;
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
