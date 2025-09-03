import { useEffect, useContext } from "react";
import { Dialog, DialogContent } from "@mui/material";
import { IoClose } from "react-icons/io5";
import { Admincontext } from "../../../context/admin";
import { GetData } from "../../../utils/Api";
import { Endpoints } from "../../../common/Api";
import { toast } from "react-hot-toast";

const DialogGrades = () => {
  const {
    openDialogGrades,
    setopenDialogGrades,
    StudentIdGrade,
    studentGrades,
    setStudentGrades,
    setStudentInfo,
    studentInfo,
  } = useContext(Admincontext);

  const handleClose = () => {
    setopenDialogGrades(false);
    // setStudentGrades([]);
    setStudentInfo(null);
  };

  const fetchStudentGrades = async () => {
    try {
      const res = await GetData(
        `${Endpoints.getStudentGrades.url}/${StudentIdGrade}/grades`,
        { withCredentials: true }
      );
      const { student, grades } = res?.data;
      setStudentGrades(grades || []);
      setStudentInfo(student || {});
    } catch (error) {
      toast.error("فشل في جلب العلامات");
      console.log(error);
    }
  };

  useEffect(() => {
    if (StudentIdGrade) {
      fetchStudentGrades();
    }
  }, [StudentIdGrade]);

  return (
    <Dialog
      maxWidth={70}
      open={openDialogGrades}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
    >
      <DialogContent className="dialog">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-0.5">
            <h2 className="text-[20px] font-medium text-main">علامات الطالب</h2>
            <p className="text-[10px] text-main opacity-60">
              الكورسات التي سجلها الطالب مع علاماته
            </p>
          </div>
          <div
            className="bg-[#CBCBCB47] absolute top-4 left-2 p-0.5 rounded-full cursor-pointer hover:bg-gray-200 transition-all"
            onClick={handleClose}
          >
            <IoClose className="h-4 w-4 " />
          </div>
        </div>

        <div className="justify-center items-center py-6 flex flex-col">
          <h2 className="text-[18px] mt-2 font-medium text-main">
            {studentInfo?.name}
          </h2>
          <div className="flex items-center justify-center rounded-full mt-1 text-main text-[12px] font-medium">
            {studentInfo?.Id}
          </div>
          <h2 className="text-[10px] text-main opacity-45 mt-1 ">
            طالب سنة {studentInfo?.academicyear}
          </h2>
        </div>

        <div className="flex justify-between pt-4">
          <p className="text-[12px] text-main opacity-45">اسم الكورس</p>
          <p className="text-[12px] text-main opacity-45">الدرجة</p>
        </div>
        <hr className="text-[#C6E8FFA3] w-[100%] mt-2" />

        {studentGrades?.length > 0 ? (
          studentGrades?.map((grade, i) => (
            <div key={i} className="flex justify-between gap-5 pt-4">
              <p className="text-[14px]  text-main">{grade?.courseName}</p>
              <p className="text-[14px] text-main ">
                {grade?.grade !== null ? `${grade?.grade}%` : "غير محددة"}
              </p>
            </div>
          ))
        ) : (
          <p className="text-center mt-6 text-main text-[14px]">
            لا توجد علامات حالياً
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default DialogGrades;
