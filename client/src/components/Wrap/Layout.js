import Headeing from "./Headeing";
import Aside from "./Aside";
import { Outlet } from "react-router-dom";
import { useContext } from "react";
import { Doctorcontext } from "../../context/Doctor";
import DialogDoctorReports from "../../pages/Doctor/DialogDoctorReports";
import DialogStudent from "../../pages/Doctor/DialogStudent";

const Layout = ({ userType, children }) => {

  const { openReports, openDialogReportsInstall } =
    useContext(Doctorcontext);
  return (
    <div className="flex min-h-screen p-[32px] gap-8">
      <Aside userType={userType} />
      <div className="flex-1">
        <Headeing userType={userType} />
        <main className="">
          <Outlet />
          {openReports && <DialogDoctorReports />}
          {openDialogReportsInstall && <DialogStudent />}
        </main>
      </div>
    </div>
  );
};

export default Layout;
