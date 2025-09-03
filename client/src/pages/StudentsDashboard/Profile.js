import React, { useContext, useEffect, useState } from "react";
import { PiCameraBold } from "react-icons/pi";
import toast from "react-hot-toast";
import { Endpoint } from "../../common/routes";
import { EditData, GetData, PostDataAuth, PostDatabyimage } from "../../common/api";
const Profile = () => {
  const [Uploading, setUploading] = useState(false);
  const [edit, setEdit] = useState(false);
  const [prev, setprev] = useState([]);
  const selectedImages = [];
  const[studentone,setStudentOne]=useState([])
  const [editdata, seteditdata] = useState({
    username: "",
    secondname: "",
    email: "",
    location: "",
    country: "",
    mobile: "",
  });
  const [formData, setFormData] = useState({
    images: [],
  });  

  useEffect(()=>{
    getonesTudenet()
  },[])
 const getonesTudenet = async()=>{
    try {
        const getall = await GetData(Endpoint.getoneStudent.url);
        if(getall){
            console.log(getall)
            setStudentOne(getall?.data?.data)
        }
    } catch (error) {
        console.log(error)
    }
 }

  const handleChange = (e) => {
    const { name, value } = e.target;
    seteditdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleonChangefile = async (e) => {
    try {
      const files = e.target.files;
      const formdata = new FormData();
      setUploading(true);
      for (let i = 0; i < files?.length; i++) {
        if (
          (files[i] && files[i].type === "image/jpg") ||
          files[i].type === "image/jpeg" ||
          files[i].type === "image/webp" ||
          files[i].type === "image/png"
        ) {
          const file = files[i];
          selectedImages.push(file);
          formdata.append("images", file);
        } else {
          toast.error('please select avalid JPG,PNG or webp image" ');
        }
      }
      const uploadingImage = await PostDatabyimage(
        Endpoint.UploadImage.url,
        formdata
      );
      if (uploadingImage) {
        const imageUrl = uploadingImage?.data?.images[0];
        setprev(imageUrl);
        await PostDataAuth(Endpoint.UploadImageStudent.url, {
          image: imageUrl,
        });
      }
    } catch (error) {
      console.log(error);
    } finally {
      setUploading(false);
    }
  };

  const setPreviousFunc = (previewArr) => {
    setprev((prev) => {
      const combine = [...prev, ...previewArr];
      setFormData((old) => ({
        ...old,
        images: combine,
      }));
      return combine;
    });
  };

  const handleEdit = () => {
    seteditdata({
      username: studentone?.username || "",
      secondname: studentone?.secondname || "",
      email: studentone?.email || "",
      location: studentone?.location || "",
      country: studentone?.country || "",
      mobile: studentone?.mobile || "",
    });
    setEdit(true);
  };
  const handleSubmit = async () => {
    try {
      const updated = await EditData(Endpoint.editdetails.url, editdata);
      if (updated) {
        toast.success("تم تحديث البيانات بنجاح", {
          style: { fontSize: "16px", fontWeight: 600 },
        });
        setEdit(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow-md w-full max-w-3xl mx-auto mt-8">
      <div className="flex flex-col items-center gap-4">
        {/* صورة الطالب */}
        <label htmlFor="images" className="relative">
          <img
            src={studentone?.images?.[0] || "رابط_افتراضي_لصورة"}
            className="h-24 w-24 object-cover rounded-full border"
            alt="student-profile"
          />
          <PiCameraBold className="absolute bottom-0 right-0 bg-[#129EC2] text-white rounded-full p-1 h-6 w-6 cursor-pointer" />
          <input
            type="file"
            id="images"
            name="images"
            className="hidden"
            onChange={(e) => handleonChangefile(e)}
          />
        </label>

        {/* اسم الطالب والرقم */}
        <h2 className="text-xl font-semibold">{studentone?.name}</h2>
        <p className="text-sm text-gray-500">الرقم الجامعي: {studentone?.Id}</p>
      </div>

      {/* تفاصيل إضافية */}
      <div className="grid grid-cols-2 gap-4 mt-6 text-right">
        <div>
          <label className="text-gray-600 text-sm">السنة الدراسية</label>
          <div className="text-main font-medium">
            {edit ? (
              <input
                type="text"
                name="academicyear"
                value={editdata.academicyear}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded"
              />
            ) : (
              studentone?.academicyear || "غير محدد"
            )}
          </div>
        </div>

        <div>
          <label className="text-gray-600 text-sm">المدينة</label>
          <div className="text-main font-medium">
            {edit ? (
              <input
                type="text"
                name="location"
                value={editdata.location}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded"
              />
            ) : (
              studentone?.location || "غير محدد"
            )}
          </div>
        </div>

        <div>
          <label className="text-gray-600 text-sm">آخر تسجيل دخول</label>
          <div className="text-gray-500 text-sm">
            {new Date(studentone?.last_login).toLocaleString("ar-EG")}
          </div>
        </div>

        <div>
          <label className="text-gray-600 text-sm">تاريخ إنشاء الحساب</label>
          <div className="text-gray-500 text-sm">
            {new Date(studentone?.createdAt).toLocaleDateString("ar-EG")}
          </div>
        </div>
      </div>

      {/* أزرار */}
      <div className="flex justify-center gap-4 mt-6">
        {edit ? (
          <>
            <button
              onClick={() => setEdit(false)}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              إلغاء
            </button>
            <button
              onClick={handleSubmit}
              className="bg-[#129EC2] text-white px-4 py-2 rounded"
            >
              حفظ التغييرات
            </button>
          </>
        ) : (
          <button
            onClick={handleEdit}
            className="bg-[#129EC2] text-white px-4 py-2 rounded"
          >
            تعديل البيانات
          </button>
        )}
      </div>
    </div>
  );
};

export default Profile;
