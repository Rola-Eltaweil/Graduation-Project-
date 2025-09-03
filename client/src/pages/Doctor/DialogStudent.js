import { Dialog, DialogContent } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { Doctorcontext } from "../../context/Doctor";
import { GetData } from "../../common/api";
import { BaseURL } from "../../common/routes";
import img from "../../assets/Rectangle 82.png";
import axios from "axios";

const DialogStudent = () => {
  const { openDialogReportsInstall, setopenDialogReportsInstall, ReportId } =
    useContext(Doctorcontext);
  const [caseData, setCaseData] = useState(null);
  const [grade, setGrade] = useState("");
  const [feedback, setFeedback] = useState("");
  const handleClose = () => {
    setopenDialogReportsInstall(false);
  };

  useEffect(() => {
    if (ReportId) {
      fetchCaseDetails(ReportId);
    }
  }, [ReportId]);

  const fetchCaseDetails = async (reportId) => {
    try {
      const res = await GetData(
        `${BaseURL}/api/report/case/details?reportId=${reportId}`
      );
      const data = res?.data?.data;
      setCaseData(data);

      const currentStudentId = data?.assignedStudents?.[0]?.studentId;
      const assignment = data?.courseId?.assignments?.find(
        (a) => a.studentId === currentStudentId
      );

      if (assignment) {
        setGrade(assignment.grade || "");
        setFeedback(assignment.feedback || "");
      } else {
        setGrade(""); 
        setFeedback("");
      }
    } catch (err) {
      console.error("فشل في جلب بيانات الحالة", err);
      alert("⚠️ لا توجد حالة مرتبطة بهذا التقرير.");
    }
  };



  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!grade || !feedback) {
      alert("يرجى تعبئة كل من التقييم والتعليق");
      return;
    }

    try {
      console.log("🚀 Sending Data:", {
        courseId: caseData?.courseId?._id,
        studentId: caseData.assignedStudents[0].studentId,
        grade: Number(grade),
        feedback,
        announcementId: caseData?.announcementId?._id,
      });

      const res = await axios.post(
        `${BaseURL}/api/course/assignment/feedback`,
        {
          courseId: caseData?.courseId?._id,
          studentId: caseData.assignedStudents[0].studentId,
          grade: Number(grade),
          feedback,
        }
      );
        console.log(res)
      alert("✅ تم إرسال التقييم بنجاح!");
      handleClose();
    } catch (error) {
      console.error("❌ فشل إرسال التقييم", error);
      alert("حدث خطأ أثناء الإرسال");
    }
  };


  const fileUrl = caseData?.courseId?.assignments?.[0]?.fileUrl;


  const handleDownloadReport = () => {
    const fileUrl = caseData?.courseId?.assignments?.[0]?.fileUrl;
    if (!fileUrl) {
      alert("لا يوجد تقرير متاح للتنزيل.");
      return;
    }

    const fullUrl = `${BaseURL}${fileUrl}`; // تأكد أن BaseURL هو نفس السيرفر الذي يقدم /uploads

    // إنشاء عنصر رابط وهمي
    const link = document.createElement("a");
    link.href = fullUrl;
    link.download = "تقرير_الطالب.docx"; // أو أي اسم تريد
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <React.Fragment>
      <Dialog
        fullWidth
        maxWidth="md"
        open={openDialogReportsInstall}
        onClose={handleClose}
      >
        <DialogContent className="dialog p-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-[18x] font-medium text-main">تقرير الحالة</h2>
              <p className="text-[12px] text-gray-500">
                هنا تستطيع تقييم أو تحميل التقرير 📁
              </p>
              <hr className="border border-[#C6E8FF] mt-2 opacity-65" />
            </div>
            <button
              onClick={handleClose}
              className="p-1 bg-gray-200 rounded-full hover:bg-gray-300"
            >
              <IoClose className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          <div className="flex gap-6 items-stretch">
            {/* يسار */}
            <div className="w-2/5 space-y-2">
              <div className="border border-[#33DDF8] rounded-2xl overflow-hidden">
                <img
                  src={
                    caseData?.patientId?.images[0]?.length > 0
                      ? caseData?.patientId?.images[0]
                      : img
                  }
                  alt="صورة المريض"
                  className="w-full h-44 object-cover"
                />
              </div>
              <div className="bg-[#E9F9FF] text-center p-3 rounded-2xl">
                <h3 className="text-main font-meduim text-[18px]">
                  {caseData?.patientId?.name || "غير معروف"}
                </h3>
                <p className="text-[14px] text-[#053E5B80]">
                  مريض مُسجّل في النظام
                </p>
              </div>
            </div>

            {/* يمين */}
            <div className="w-3/5 bg-[#E9F9FF] rounded-2xl p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[16px] text-gray-500">العمر</p>
                  <h4 className="text-main font-meduim text-[15px] mt-1">
                    {caseData?.patientId?.age || "غير معروف"} سنة
                  </h4>
                </div>
                <div>
                  <p className="text-[16px] text-gray-500">رقم الهاتف</p>
                  <h4 className="text-main font-meduim text-[15px] mt-1">
                    {caseData?.patientId?.mobile || "غير متوفر"}
                  </h4>
                </div>
              </div>

              <div>
                <p className="text-[16px] text-gray-500">الحالة المرضية</p>
                <h4 className="text-main font-medium text-[15px] mt-1">
                  {caseData?.patientId?.diagnosis || "لا توجد حالة مرضية محددة"}
                </h4>
              </div>

              <div>
                <p className="text-[16px] text-gray-500 ">تعليمات خاصة</p>
                {caseData?.patientId?.diseases?.length > 0 ||
                caseData?.patientId?.sensetivity?.length > 0 ? (
                  <h4 className="text-main font-medium text-[15px] mt-1">
                    {caseData.patientId.diseases.join("، ")}
                    {caseData.patientId.sensetivity?.length > 0 &&
                      `، حساسية تجاه: ${caseData.patientId.sensetivity.join(
                        "، "
                      )}`}
                  </h4>
                ) : (
                  <p className="text-gray-400 italic">
                    لا توجد تعليمات خاصة أو أمراض مزمنة
                  </p>
                )}
              </div>

              <div>
                <p className="text-[16px] text-gray-500">رابط التقرير</p>
                {caseData?.courseId?.assignments?.[0]?.fileUrl ? (
                  <a
                    href={`${BaseURL}${caseData.courseId.assignments[0].fileUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-main underline hover:text-[#0d6efd] text-[15px] mt-1 block"
                  >
                    عرض / تنزيل التقرير 📄
                  </a>
                ) : (
                  <p className="text-gray-400 italic">لا يوجد تقرير مرفوع</p>
                )}
              </div>
            </div>
          </div>

          {/* <div className="bg-[#E9F9FF] rounded-xl p-4 mt-6">
            <h3 className="text-[18px] font-meduim text-[#658CA0] mb-2">
              تقرير الحالة:
            </h3>
            <div className="flex gap-4 bg-[#f4fcff] p-3 rounded-xl border border-[#053E5B3D]">
              <div className="w-1/4">
                <img
                  src={
                    caseData?.patientId?.images[0]?.length > 0
                      ? caseData?.patientId?.images[0]
                      : img
                  }
                  alt="تقرير"
                  className="rounded-md h-20 object-cover w-full"
                />
              </div>
              <div className="w-3/4">
                <p className="text-[16px] text-gray-700">
                  {caseData?.notes ||
                    "المريض يعاني من أعراض تحتاج للمتابعة الدقيقة والمستمرة."}
                </p>
              </div>
            </div>
          </div> */}

          <form
            onSubmit={handleSubmit}
            className="mt-6 border-t pt-6 border-[#C6E8FFA3]"
          >
            <h3 className="text-[18px] font-medium text-[#658CA0] mb-3">
              إضافة تعليق أو تقييم:
            </h3>

            {/* التقييم */}
            <div className="mb-4">
              <label className="block text-[14px] mb-1 text-main">
                التقييم
              </label>
              <input
                type="number"
                min="0"
                max="100"
                placeholder="أدخل التقييم"
                className="w-full text-[15px] border border-[#053E5B3D] rounded-lg p-2 "
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
              />
            </div>

            {/* التعليق */}
            <div className="mb-4">
              <label className="block text-[14px] mb-1 text-main">
                التعليق
              </label>
              <textarea
                placeholder="أدخل تعليقك على التقرير"
                className="w-full text-[15px] outline-none h-28 border border-[#053E5B3D] rounded-lg p-3  resize-none"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
            </div>

            <div className="flex justify-center gap-4 mt-4">
              <button
                type="submit"
                className="bg-[#129EC2] text-white text-[16px] px-6 py-2 rounded-lg font-meduim"
              >
                إرسال
              </button>
              <button
                onClick={handleDownloadReport}
                type="button"
                className="border border-[#129EC2] text-[#129EC2] text-[16px] px-6 py-2 rounded-lg font-meduim"
              >
                تنزيل التقرير
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </React.Fragment>
  );
};

export default DialogStudent;
