import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Upload } from "lucide-react";
import { TbSend } from "react-icons/tb";
import { RxText } from "react-icons/rx";
import { FiCalendar } from "react-icons/fi";
import { LuFileText } from "react-icons/lu";
import { GetData } from "../../../common/api";
import { Endpoint } from "../../../common/routes";
import toast from "react-hot-toast";
import { Usercontext } from "../../../context/User";
import { Alert } from "../../../components/Alert";

const ReportUpload = () => {
  const [DataAnnoncment, setDataAnnoncment] = useState([]);
  const [states, setStates] = useState({});
  const { StudentData, GetstudentDeatils, triggerNotifRefresh } =
    useContext(Usercontext);

  useEffect(() => {
    GetstudentDeatils();
  }, []);

  useEffect(() => {
    if (StudentData.length > 0) {
      fetchAnnouncements();
    }
  }, [StudentData]);

  const fetchAnnouncements = async () => {
    try {
      const res = await GetData(
        `${Endpoint.getallAnnoncmentbystudentCourse.url}/${StudentData[0]?._id}`
      );
      if (res) {
        setDataAnnoncment(res.data.announcements);
        const initialStates = {};
        for (const ann of res.data.announcements) {
          const { submitted, reportId } = await checkIfSubmitted(
            StudentData[0]?._id,
            ann._id
          );

          initialStates[ann._id] = {
            file: null,
            reportText: "",
            textInput: "",
            showTextInput: false,
            openUploadReport: false,
            submitted,
            reportId, // ✅ أضف هذا
            patientCaseId: ann.patientCaseId || "",
          };
        }
        setStates(initialStates);
      }
    } catch (error) {
      console.error("Error fetching announcements:", error);
    }
  };

  const checkIfSubmitted = async (studentId, announcementId) => {
    try {
      const response = await GetData(
        `${Endpoint.Checksubmit.url}?studentId=${studentId}&announcementId=${announcementId}`
      );
      return {
        submitted: response.data.isSubmitted,
        reportId: response.data.reportId || null,
      };
    } catch (error) {
      console.error("❌ Error checking submission:", error);
      return { submitted: false, reportId: null };
    }
  };
  
  

  const isDeadlinePassed = (deadline) => {
    const today = new Date();
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    return new Date(deadline) < endOfToday;
  };

  const handleFileChange = (annId, e) => {
    setStates((prev) => ({
      ...prev,
      [annId]: {
        ...prev[annId],
        file: e.target.files[0],
      },
    }));
  };

  const handleTextIconClick = (annId) => {
    setStates((prev) => ({
      ...prev,
      [annId]: {
        ...prev[annId],
        showTextInput: !prev[annId].showTextInput,
      },
    }));
  };

  const handleSubmit = async (e, ann) => {
    e.preventDefault();
    const annState = states[ann._id];
    if (!annState.file) {
      alert("يرجى إرفاق ملف التقرير.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("studentId", StudentData[0]?._id);
      formData.append("title", annState.textInput || "بدون عنوان");
      formData.append("description", annState.reportText);
      formData.append("courseId", ann.courseId._id);
      formData.append("announcementId", ann._id);

      // ✅ أضف هذا الشرط لتجنب إرسال قيمة غير صالحة
      if (annState.patientCaseId && annState.patientCaseId.trim() !== "") {
        formData.append("patientCaseId", annState.patientCaseId);
      }

      formData.append("reportFile", annState.file);

      const response = await axios.post(Endpoint.addReport.url, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setStates((prev) => ({
        ...prev,
        [ann._id]: {
          ...prev[ann._id],
          submitted: true,
          file: null,
          reportText: "",
          textInput: "",
          openUploadReport: false,
          reportId: response.data.report._id,
        },
      }));

      triggerNotifRefresh();

      toast.success("✅ تم تسليم التقرير بنجاح!", {
        style: { fontSize: "16px", fontWeight: 600 },
      });
    } catch (error) {
      console.error("❌ خطأ أثناء رفع التقرير:", error);
      alert("❌ حدث خطأ أثناء رفع التقرير.");
    }
  };
  
  
  const handleDeleteSubmission = async (annId) => {
    const annState = states[annId];
    if (!annState.reportId) {
      toast.error("لا يوجد تقرير لحذفه.");
      return;
    }

    const result = await Alert();
    if (!result.isConfirmed) {
      return; 
    }

    try {
      await axios.delete(`${Endpoint.deleteReport.url}/${annState.reportId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
        },
      });

      setStates((prev) => ({
        ...prev,
        [annId]: {
          ...prev[annId],
          submitted: false,
          reportText: "",
          textInput: "",
          file: null,
          openUploadReport: false,
          reportId: null,
        },
      }));

      triggerNotifRefresh(); 

      toast.success("❌ تم حذف التقرير بنجاح");
    } catch (error) {
      console.error("خطأ أثناء حذف التقرير:", error);
      toast.error("حدث خطأ أثناء حذف التقرير.");
    }
  };
  
  

  return (
    <div className="mt-8">
      {DataAnnoncment?.length > 0 ? (
        DataAnnoncment.map((ann) => {
          const annState = states[ann._id] || {};
          const deadlinePassed = isDeadlinePassed(ann.deadline);

          return (
            <div key={ann._id} className="mb-6">
              {/* كارت الإعلان */}
              <div
                className={`rounded-lg w-full shadow-sm ${
                  deadlinePassed ? "bg-red-100" : "bg-[#E9F9FF]"
                }`}
              >
                <div className="flex items-center justify-between p-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="bg-[#D2E7EF] rounded-full p-1.5">
                        <LuFileText className="w-[25px] h-[25px] text-[#053E5B]" />
                      </div>
                      <h3 className="text-[20px] font-semibold text-[#053E5B] mt-1">
                        {ann.courseId?.courseName} - {ann.courseId?.code}
                      </h3>
                    </div>
                    <p className="text-[14px] text-main opacity-60 mt-3 px-9 font-medium">
                      تفاصيل: {ann.description}
                    </p>
                    <p className="text-[14px] text-main opacity-60 mt-3 px-9 font-medium">
                      د. {ann.doctor?.username || "اسم الدكتور"}
                    </p>
                    {deadlinePassed && (
                      <p className="text-red-600 font-semibold text-sm px-8 mt-2">
                        ⚠️ انتهى موعد التسليم
                      </p>
                    )}
                  </div>
                  <p className="text-[14px] text-gray-600 flex items-center gap-1 opacity-80 font-medium">
                    <FiCalendar className="w-4 h-4" />
                    {new Date(ann.createdAt).toLocaleDateString("ar-EG", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <hr className="mb-3 border-[#C6E8FF]" />
                <div className="flex justify-between items-center px-4 pb-4">
                  <p className="text-[14px] text-[#053E5B] font-semibold px-9">
                    الدرجة: {ann.totalgrade}
                  </p>
                  <p className="text-[14px] text-gray-600">
                    موعد التسليم{" "}
                    <span className="font-semibold text-[#053E5B]">
                      {new Date(ann.deadline).toLocaleDateString("ar-EG", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </p>
                </div>
              </div>

              {/* زر تسليم التقرير */}
              <div className="flex items-end justify-end mt-2">
                {annState.submitted ? (
                  <div className="flex gap-2 items-center">
                    <button
                      onClick={() => handleDeleteSubmission(ann._id)}
                      className="bg-red-500 text-white text-[14px] py-2 px-3 rounded-[6px] font-medium flex items-center gap-1"
                    >
                      حذف التسليم
                    </button>
                
                  </div>
                ) : (
                  <button
                    onClick={() =>
                      setStates((prev) => ({
                        ...prev,
                        [ann._id]: {
                          ...prev[ann._id],
                          openUploadReport: !prev[ann._id]?.openUploadReport,
                        },
                      }))
                    }
                    className="bg-main text-white text-[14px] py-2 px-4 rounded-[6px] font-medium"
                  >
                    تسليم التقرير
                  </button>
                )}
              </div>

              {/* فورم تسليم التقرير */}
              {annState.openUploadReport && (
                <div className="bg-[#E9F9FF] py-4 mt-4 rounded-lg shadow-md max-w-sm">
                  <h2 className="text-right text-[18px] font-medium text-main mb-4 px-4">
                    تسليم التقرير{" "}
                    <span className="text-[14px]">
                      ({ann?.courseId?.courseName})
                    </span>
                  </h2>
                  <hr className="mb-6 border-[#C6E8FF]" />
                  <form onSubmit={(e) => handleSubmit(e, ann)} className="px-4">
                    <textarea
                      className="w-full h-48 rounded-lg border border-[#053e5b42] text-[16px] p-3 outline-none resize-none"
                      placeholder="اكتب تقريرك هنا..."
                      value={
                        annState.file
                          ? `📄 الملف: ${annState.file.name}\n\n${annState.reportText}`
                          : annState.reportText
                      }
                      onChange={(e) =>
                        setStates((prev) => ({
                          ...prev,
                          [ann._id]: {
                            ...prev[ann._id],
                            reportText: e.target.value,
                          },
                        }))
                      }
                    ></textarea>

                    {annState.showTextInput && (
                      <div className="mt-2">
                        <label className="block mb-1 font-semibold text-blue-900">
                          عنوان أو ملاحظات:
                        </label>
                        <input
                          type="text"
                          className="w-full rounded-lg border border-blue-100 p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                          placeholder="اكتب عنوان التقرير هنا..."
                          value={annState.textInput}
                          onChange={(e) =>
                            setStates((prev) => ({
                              ...prev,
                              [ann._id]: {
                                ...prev[ann._id],
                                textInput: e.target.value,
                              },
                            }))
                          }
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex gap-4 items-center">
                        <label
                          htmlFor={`file-upload-${ann._id}`}
                          className="cursor-pointer"
                        >
                          <Upload className="w-5 h-5 hover:text-main hover:scale-105 transition-all opacity-70" />
                        </label>
                        <input
                          id={`file-upload-${ann._id}`}
                          type="file"
                          accept=".pdf,.doc,.docx,.jpg,.png"
                          className="hidden"
                          onChange={(e) => handleFileChange(ann._id, e)}
                        />

                        <button
                          type="button"
                          className={`hover:text-blue-700 ${
                            annState.showTextInput ? "text-blue-700" : ""
                          }`}
                          onClick={() => handleTextIconClick(ann._id)}
                        >
                          <RxText className="w-5 h-5 hover:text-main hover:scale-105 transition-all opacity-70" />
                        </button>
                      </div>
                      <button type="submit" className="p-2" title="إرسال">
                        <TbSend className="w-5 h-5 hover:text-main hover:scale-105 transition-all opacity-70" />
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          );
        })
      ) : (
        <p className="text-center text-gray-500">
          لا توجد إعلانات متاحة حالياً.
        </p>
      )}
    </div>
  );
};

export default ReportUpload;
