import Headeing from "./Headeing";
import Aside from "./Aside";
import { Outlet } from "react-router-dom";
import { useContext } from "react";
import { Admincontext } from "../../context/admin";
import DialogGrades from "../../pages/Dashboard/Studentgrades/DialogGrades";
import EditDialog from "../../pages/Dashboard/Sections/Allstudents/EditDialog";
import EditDialogDoctor from "../../pages/Dashboard/Sections/AllDoctors/EditDialog";
import EditDialogCourse from "../../pages/Dashboard/Sections/Allcourses/EditDialogCourse";
import EditDialogReception from "../../pages/Dashboard/Sections/AllReceptions/EditDialogReception";

const Layout = () => {
  const {
    openDialogGrades,
    openEditStudent,
    openEditDoctor,
    openEditReceptions,
    openEditcourse,
  } = useContext(Admincontext);
  return (
    <div className="flex min-h-screen p-[32px] gap-8">
      <Aside />
      <div className="flex-1">
        <Headeing />
        <main className="">
          <Outlet />
          {openDialogGrades && <DialogGrades />}
          {openEditStudent && <EditDialog />}
          {openEditDoctor && <EditDialogDoctor />}
          {openEditcourse && <EditDialogCourse />}
          {openEditReceptions && <EditDialogReception />}
        </main>
      </div>
    </div>
  );
};

export default Layout;
