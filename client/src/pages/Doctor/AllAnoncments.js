import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { FiEdit, FiTrash2, FiSave, FiXCircle } from "react-icons/fi";
import { Usercontext } from "../../context/User";
import toast from "react-hot-toast";
import { Endpoint } from "../../common/routes";
import { Alert } from "../../components/Alert";
import { EditData, GetData } from "../../common/api";

const DoctorAnnouncementsList = () => {
  const { user } = useContext(Usercontext);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");
  const [editedDescription, setEditedDescription] = useState("");

  const fetchAnnouncements = async () => {
    try {
      if (!user || !user._id) return;
      const res = await GetData(
        `${Endpoint.getDoctorAnnouncements.url}/${user._id}`
      );
      setAnnouncements(res.data);
    } catch (err) {
      toast.error("❌ فشل في تحميل الإعلانات");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (ann) => {
    setEditingId(ann._id);
    setEditedTitle(ann.title);
    setEditedDescription(ann.description || "");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditedTitle("");
    setEditedDescription("");
  };

  const handleSave = async (id) => {
    try {
      const token = localStorage.getItem("accesstoken");
      if (!token) {
        toast.error("⚠️ غير مصرح لك بإجراء هذا التعديل");
        return;
      }

      const res = await axios.put(
        `${Endpoint.updateAnnouncement.url}/${id}`,
        {
          title: editedTitle,
          description: editedDescription,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          withCredentials: true, // ⬅️ أضف هذا
        }
      );

      toast.success("✅ تم تحديث الإعلان");
      handleCancelEdit();
      fetchAnnouncements();
    } catch (err) {
      console.error("❌ فشل التحديث:", err.response?.data || err.message);
      toast.error("❌ فشل في تحديث الإعلان");
    }
  };
  
  

  const deleteAnnouncement = async (id) => {
    const result = await Alert(); // Swal أو sweetalert2
    if (!result.isConfirmed) return;

    try {
      const token = localStorage.getItem("accesstoken");
      await axios.delete(`${Endpoint.deleteAnnouncement.url}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("✅ تم حذف الإعلان");
      fetchAnnouncements();
    } catch (err) {
      console.error("❌ خطأ الحذف:", err.response?.data || err.message);
      toast.error(err.response?.data?.message || "❌ فشل في حذف الإعلان");
    }
  };
  useEffect(() => {
    fetchAnnouncements();
  }, []);

  return (
    <div className="mt-4 bg-gradient-to-br from-[#f0f8ff] to-[#d6eaf8] shadow-xl rounded-xl p-6">
      <h3 className="text-sm font-bold text-[#053E5B] mb-6 border-b pb-2">
        🗂️ الإعلانات المنشورة من قبلك
      </h3>

      {loading ? (
        <p className="text-[16px] text-gray-600">...جاري التحميل</p>
      ) : announcements.length === 0 ? (
        <p className="text-[16px] text-gray-500">لا يوجد إعلانات حالياً.</p>
      ) : (
        <div className="space-y-4">
          {announcements.map((ann) => (
            <details
              key={ann._id}
              open={editingId === ann._id}
              className="bg-white shadow-md rounded-lg p-4 border"
            >
              <summary className="cursor-pointer text-blue-800 font-semibold text-[18px] flex justify-between items-center">
                📘 {ann.title}
                <span className="text-[14px] text-gray-500">
                  الموعد النهائي: {ann.deadline?.split("T")[0]}
                </span>
              </summary>

              <div className="mt-3 text-gray-700 text-sm leading-relaxed">
                {editingId === ann._id ? (
                  <>
                    <div className="mb-2">
                      <label className="block text-[14px] font-medium mb-1">
                        عنوان الإعلان:
                      </label>
                      <input
                        className="w-full border rounded px-2 py-2 text-[15px]"
                        value={editedTitle}
                        onChange={(e) => setEditedTitle(e.target.value)}
                      />
                    </div>
                    <div className="mb-2">
                      <label className="block text-[14px] font-medium mb-1">
                        الوصف:
                      </label>
                      <textarea
                        className="w-full border rounded px-2 py-1 resize-none text-[15px]"
                        value={editedDescription}
                        onChange={(e) => setEditedDescription(e.target.value)}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <p className="mb-2 text-[14px]">
                      <span className="font-medium">الوصف:</span>{" "}
                      {ann.description || "لا يوجد وصف"}
                    </p>
                  </>
                )}

                <p className="mb-2 text-[14px]">
                  <span className="font-medium">المادة:</span>{" "}
                  {ann.courseId?.courseName}
                </p>

                <div className="flex justify-end gap-3 mt-4">
                  {editingId === ann._id ? (
                    <>
                      <button
                        onClick={() => handleSave(ann._id)}
                        className="text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-md text-[14px] flex items-center gap-1"
                      >
                        <FiSave className="w-4 h-4" />
                        حفظ
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="text-white bg-gray-500 hover:bg-gray-600 px-3 py-1.5 rounded-md text-[14px] flex items-center gap-1"
                      >
                        <FiXCircle className="w-4 h-4" />
                        إلغاء
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEdit(ann)}
                        className="text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-md text-[15px] flex items-center gap-1"
                      >
                        <FiEdit className="w-4 h-4" />
                        تعديل
                      </button>
                      <button
                        onClick={() => deleteAnnouncement(ann._id)}
                        className="text-white bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-md text-[15px] flex items-center gap-1"
                      >
                        <FiTrash2 className="w-4 h-4" />
                        حذف
                      </button>
                    </>
                  )}
                </div>
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
};

export default DoctorAnnouncementsList;
