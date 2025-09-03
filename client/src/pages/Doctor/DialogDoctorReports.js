import React, { useContext, useEffect, useState } from "react";
import { Doctorcontext } from "../../context/Doctor";
import { Dialog, DialogContent } from "@mui/material";
import { IoClose } from "react-icons/io5";
import { FiCalendar } from "react-icons/fi";
import { LuFileText } from "react-icons/lu";
import { GetData } from "../../common/api";
import { BaseURL } from "../../common/routes";

const DialogDoctorReports = () => {
  const {
    openReports,
    setopenReports,
    StudentIId,
    setopenDialogReportsInstall,
    setReportId,
  } = useContext(Doctorcontext);

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setopenReports(false);
  };

  useEffect(() => {
    const fetchReports = async () => {
      if (!StudentIId) return;
      setLoading(true);
      try {
        const res = await GetData(
          `${BaseURL}/api/report/student/reports?studentId=${StudentIId}`
        );
        console.log("التقارير:", res?.data?.message);
        setReports(res?.data?.message || []);
        
      } catch (error) {
        console.error("فشل في جلب التقارير:", error);
      }
      setLoading(false);
    };

    fetchReports();
  }, [StudentIId]);

  return (
    <Dialog maxWidth="md" fullWidth open={openReports} onClose={handleClose}>
      <DialogContent className="dialog">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-0.5">
            <h2 className="text-[18px] font-medium text-main">
              تقارير الحالات
            </h2>
            <p className="text-main opacity-60 text-[8px] font-normal">
              هنا تستطيع تقييم أو تحميل التقرير 📁
            </p>
            <hr className="mb-3 mt-2 border-[#C6E8FF] w-52" />
          </div>
          <div className="bg-[#CBCBCB47] p-1 rounded-full cursor-pointer hover:bg-gray-200 transition-all">
            <IoClose className="h-4 w-4" onClick={handleClose} />
          </div>
        </div>

        {/* عرض التقارير */}
        {reports.map((report, index) => {
          const reportAnnouncementId =
            report.announcementId?._id || report.announcementId;

          console.log(`📄 تقرير رقم ${index + 1}`);
          console.log("🔹 report.announcementId:", report.announcementId);
          console.log(
            "🔹 reportAnnouncementId المستخدم:",
            reportAnnouncementId
          );
          console.log("📚 قائمة assignments:", report?.courseId?.assignments);
          console.log("👤 StudentIId:", StudentIId);

          const assignment = report?.courseId?.assignments?.find((a, i) => {
            const sameStudent = String(a.studentId) === String(StudentIId);
            const sameAnnouncement =
              String(a.announcementId) === String(reportAnnouncementId);

            console.log(`➡️ مقارنة Assignment ${i}:`);
            console.log(
              "   🔸 studentId:",
              a.studentId,
              "===",
              StudentIId,
              "=>",
              sameStudent
            );
            console.log(
              "   🔸 announcementId:",
              a.announcementId,
              "===",
              reportAnnouncementId,
              "=>",
              sameAnnouncement
            );

            return sameStudent && sameAnnouncement;
          });

          console.log("✅ هل تم العثور على assignment؟", !!assignment);
          const isGraded = assignment && Number.isFinite(assignment.grade);
          console.log(
            "🎯 هل تم التقييم؟",
            isGraded ? `نعم (${assignment.grade})` : "لا"
          );

          return (
            <div
              key={report._id}
              onClick={() => {
                setopenDialogReportsInstall(true);
                setReportId(report._id);
              }}
              className="rounded-lg w-full shadow-sm bg-[#E9F9FF] mt-2 cursor-pointer"
            >
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <div className="bg-[#D2E7EF] rounded-full p-1.5">
                    <LuFileText className="w-[25px] h-[25px] text-[#053E5B]" />
                  </div>
                  <h3 className="text-[18px] font-medium text-[#053E5B] mt-1">
                    {report?.courseId?.courseName || "بدون اسم مقرر"}
                  </h3>
                </div>
                <p className="text-[14px] text-gray-600 flex items-center gap-1 opacity-80 font-medium">
                  <FiCalendar className="w-4 h-4" />
                  {new Date(report?.submittedAt).toLocaleDateString("ar-EG", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}
                </p>
              </div>

              <hr className="mb-3 border-[#C6E8FF]" />

              <div className="flex justify-between items-center px-4 pb-4">
                <p className="text-[14px] text-[#053E5B] font-semibold px-9">
                  {isGraded ? `${assignment.grade}/100` : "—"}
                </p>
                <p className="text-[14px] font-medium">
                  {isGraded ? (
                    <span className="text-green-600">تم التقييم</span>
                  ) : (
                    <span className="text-yellow-600">لم يتم التقييم بعد</span>
                  )}
                </p>
              </div>
            </div>
          );
        })}

        {!loading && reports.length === 0 && (
          <div className="text-center text-gray-600 mt-4 text-sm">
            لا يوجد تقرير تم تسليمه من قبل الطالب. 📭
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default DialogDoctorReports;
