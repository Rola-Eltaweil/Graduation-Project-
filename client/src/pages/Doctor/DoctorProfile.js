import React, { useContext, useState, useMemo, useEffect } from "react";
import { Usercontext } from "../../context/User";
import { MdLocationOn, MdEmail } from "react-icons/md";
import { FaPhone, FaBuilding, FaGraduationCap, FaEdit } from "react-icons/fa";
import toast from "react-hot-toast";
import { EditData, EditDataAuth, PostDataAuth, PostDatabyimage } from "../../common/api";
import { PiCameraBold } from "react-icons/pi";
import { BaseURL, Endpoint } from "../../common/routes";

const DoctorProfile = () => {
  const { user, GetDoctorDeatils } = useContext(Usercontext);
  const [uploading, setUploading] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const initialFormData = useMemo(() => {
    if (!user) return null;
    return {
      bio: user.bio || "",
      educational_level: user.educational_level || "",
      mobile: user.mobile || "",
      location: user.location || "",
      department: user.department || "",
      email: user.email || "",
    };
  }, [user]);

  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    if (initialFormData) {
      setFormData(initialFormData);
    }
  }, [initialFormData]);

  if (!user || !formData) return <p>جارٍ تحميل البيانات...</p>;

  const handleImageUpload = async (e) => {
    try {
      const files = e.target.files;
      const imageData = new FormData();
      if (!files || files.length === 0) return;

      const file = files[0];

      if (
        file.type === "image/jpg" ||
        file.type === "image/jpeg" ||
        file.type === "image/png" ||
        file.type === "image/webp"
      ) {
        imageData.append("images", file);
      } else {
        toast.error("يرجى اختيار صورة بصيغة JPG أو PNG أو WEBP");
        return;
      }

      setUploading(true);

      const resUpload = await PostDatabyimage(
        Endpoint.uploadDoctorImage.url,
        imageData
      );

      const imageUrl = resUpload?.data?.images[0];

      if (!imageUrl) {
        toast.error("فشل رفع الصورة");
        return;
      }

      await PostDataAuth(`${BaseURL}/api/doctor/profile/update-image`, {
        image: imageUrl,
      });

      await GetDoctorDeatils();
      toast.success("✅ تم تحديث الصورة");
    } catch (err) {
      console.error("❌ Error uploading image:", err.message);
      toast.error("❌ فشل في رفع الصورة");
    } finally {
      setUploading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    setFormData(initialFormData);
    setEditMode(false);
  };

  const handleSave = async () => {
    try {
      const res = await EditDataAuth(
        `${BaseURL}/api/doctor/profile/update-info`,
        formData
      );
      if (res?.data?.success) {
        toast.success("✅ تم حفظ التعديلات بنجاح");
        await GetDoctorDeatils();
        setEditMode(false);
      } else {
        toast.error("حدث خطأ أثناء الحفظ");
      }
    } catch (error) {
      toast.error("فشل في تحديث البيانات");
      console.error("❌ error:", error.response?.data || error.message);
    }
  };
  

  const InfoBox = ({ icon, label, name }) => (
    <div className="flex items-start gap-3 p-3 rounded-xl shadow-md bg-gradient-to-br from-white via-gray-50 to-[#F1F9FC]">
      <div className="text-[#129EC2] mt-1 text-[23px]">{icon}</div>
      <div>
        <p className="text-[15px] text-gray-500 ">{label}</p>
        <p className="font-medium text-[13px] mt-0.5 text-gray-700 break-words whitespace-pre-wrap">
          {formData[name] || "—"}
        </p>
      </div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto mt-10 bg-[#f0f4f8] rounded-3xl shadow-xl overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 bg-white/60 backdrop-blur-sm">
        <div className="flex flex-col items-center md:items-start text-center md:text-start">
          <div className="relative">
            <img
              src={
                user?.images
                  ? `${user.images}?v=${Date.now()}`
                  : "https://cdn-icons-png.flaticon.com/512/3870/3870822.png"
              }
              alt="doctor-avatar"
              className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover"
            />
            <label
              htmlFor="upload-image"
              className="absolute bottom-1 right-1 bg-[#129EC2] p-1.5 rounded-full cursor-pointer shadow hover:scale-110 transition"
              title="تغيير الصورة"
            >
              <PiCameraBold className="text-white w-4 h-4" />
              <input
                type="file"
                accept="image/*"
                id="upload-image"
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>
          </div>

          <h2 className="text-[18px] font-bold text-[#053E5B] mt-4">
            دكتور :{user.username}
          </h2>
          <p className="text-[12px] text-gray-600 mt-1 ">
            {user.bio || "لا يوجد نبذة مضافة بعد"}
          </p>
          <button
            className="mt-3 text-[14px] text-blue-600 hover:underline flex items-center gap-1"
            onClick={() => setEditMode(true)}
          >
            <FaEdit className="text-[20px]" /> تعديل الملف الشخصي
          </button>
        </div>

        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <InfoBox
            label="المستوى الدراسي"
            icon={<FaGraduationCap />}
            name="educational_level"
          />
          <InfoBox label="القسم" icon={<FaBuilding />} name="department" />
          <InfoBox label="البريد الإلكتروني" icon={<MdEmail />} name="email" />
          <InfoBox label="رقم الهاتف" icon={<FaPhone />} name="mobile" />
          <InfoBox label="الموقع" icon={<MdLocationOn />} name="location" />
        </div>

        {/* نموذج التعديل */}
        {editMode && (
          <div className="col-span-full mt-8">
            <h3 className="text-[18px] font-semibold text-[#053E5B] mb-3">
              تعديل البيانات
            </h3>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              className="border rounded px-3 py-2 text-[13px] outline-none resize-none w-full mb-4"
              placeholder="نبذة عنك"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <input
                name="educational_level"
                value={formData.educational_level}
                onChange={handleChange}
                className="border  rounded px-3 py-2 text-[14px]"
                placeholder="المستوى الدراسي"
              />
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="border text-[14px] rounded px-3 py-2 "
                placeholder="القسم"
              />
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="border rounded px-3 py-2 text-[14px]"
                placeholder="البريد الإلكتروني"
              />
              <input
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                className="border rounded px-3 py-2 text-[14px]"
                placeholder="رقم الهاتف"
              />
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="border rounded px-3 py-2 text-[14px]"
                placeholder="الموقع"
              />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                className="bg-gray-300 text-[14px] text-gray-800 px-4 py-2 rounded"
                onClick={handleCancel}
              >
                إلغاء
              </button>
              <button
                className="bg-[#129EC2] text-[14px] text-white px-4 py-2 rounded"
                onClick={handleSave}
              >
                حفظ
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorProfile;
