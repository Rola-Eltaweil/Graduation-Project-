import React, { useContext, useEffect, useState } from "react";
import { PiCameraBold } from "react-icons/pi";
import toast from "react-hot-toast";
import { EditData, PostDataAuth, PostDatabyimage } from "../../../utils/Api";
import { Endpoints } from "../../../common/Api";
import { Admincontext } from "../../../context/admin";

const Profile = () => {
  const [Uploading, setUploading] = useState(false);
  const { GetAdminDetails, Admin } = useContext(Admincontext);
  const [edit, setEdit] = useState(false);
  const [prev, setprev] = useState([]);
  const selectedImages = [];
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

  useEffect(() => {
    GetAdminDetails();
  }, []);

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
        Endpoints.UploadImage.url,
        formdata
      );
      if (uploadingImage) {
        const imageUrl = uploadingImage?.data?.images[0];
        setprev(imageUrl);
        await PostDataAuth(Endpoints.SaveProfileImage.url, { image: imageUrl });
        await GetAdminDetails();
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
      username: Admin?.username || "",
      secondname: Admin?.secondname || "",
      email: Admin?.email || "",
      location: Admin?.location || "",
      country: Admin?.country || "",
      mobile: Admin?.mobile || "",
    });
    setEdit(true);
  };
  const handleSubmit = async () => {
    try {
      const updated = await EditData(Endpoints.editdetails.url, editdata);
      if (updated) {
        toast.success("تم تحديث البيانات بنجاح", {
          style: { fontSize: "16px", fontWeight: 600 },
        });
        setEdit(false);
        GetAdminDetails();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full flex flex-col gap-4 justify-center mt-4">
      <div className="  h-32 bg-[#E9F9FF]  rounded-[10px] w-[100%] relative">
        <label
          htmlFor="images"
          className="flex flex-col gap-4 justify-center items-center py-5"
        >
          <div
            className=" flex justify-center items absolute top-[-50px] "
            id="upload"
          >
            {Admin?.images?.length > 0 ? (
              <img
                src={Admin?.images[0]}
                onChange={setPreviousFunc}
                className="h-20 shadow-md w-20 object-cover cursor-pointer rounded-full"
                alt=""
                name="images"
              />
            ) : (
              <img
                src={
                  "https://t4.ftcdn.net/jpg/04/75/00/99/360_F_475009987_zwsk4c77x3cTpcI3W1C1LU4pOSyPKaqi.jpg"
                }
                className="h-20 w-20 object-cover cursor-pointer rounded-full"
                alt=""
              />
            )}
            <div className="absolute cursor-pointer">
              <PiCameraBold className="absolute top-[80px] right-2 text-white bg-[#053E5B] rounded-full h-5 w-5 opacity-45 p-1" />
            </div>
            <input
              type="file"
              className="hidden"
              onChange={(e) => handleonChangefile(e)}
              id="images"
              name="images"
            />
          </div>
        </label>
        <div className="mt-5 text-center">
          <h2 className="text-[16px] text-main font-semibold">
            {" "}
            {Admin?.username} {Admin?.secondname}
          </h2>

          <h2 className="text-[12px] text-main mt-1"> آدمن</h2>
        </div>
      </div>

      <div className=" gap-4 py-4 bg-[#E9F9FF]  rounded-[10px] w-[100%] relative">
        <div className="mt-2 text-center">
          <h2 className="text-[14px] text-main font-medium">
            {" "}
            البيانات الشخصية
          </h2>
          <hr className="mt-2 mb-4 text-[#C6E8FF]" />
          <div className="flex justify-between items-center px-5 ">
            <div className="flex flex-col gap-1">
              <h4 className="text-label text-[14px] font-normal">
                الإسم الأول
              </h4>
              <span className="text-main text-[16px] font-medium mt-1">
                {edit ? (
                  <input
                    type="text"
                    name="username"
                    value={editdata.username}
                    onChange={handleChange}
                    className="mt-2 p-3 h-9 w-full"
                  />
                ) : (
                  Admin?.username
                )}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <h4 className="text-label text-[14px] font-normal">
                الإسم الثاني{" "}
              </h4>
              <span className="text-main text-[16px] font-medium mt-1">
                {edit ? (
                  <input
                    type="text"
                    name="secondname"
                    value={editdata.secondname}
                    onChange={handleChange}
                    className="mt-2 p-3 h-9 w-full"
                  />
                ) : (
                  Admin?.secondname
                )}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <h4 className="text-label text-[14px] font-normal">رقم الهاتف</h4>
              <span className="text-main text-[16px] font-medium mt-1">
                {edit ? (
                  <input
                    type="text"
                    name="mobile"
                    value={editdata.mobile}
                    onChange={handleChange}
                    className="mt-2 p-3 h-9 w-full"
                  />
                ) : (
                  Admin?.mobile
                )}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <h4 className="text-label text-[14px] font-normal">
                البريد الإلكتروني
              </h4>
              <span className="text-main text-[16px] font-medium mt-1">
                {edit ? (
                  <input
                    type="text"
                    name="email"
                    value={editdata.email}
                    onChange={handleChange}
                    className="mt-2 p-3 h-9 w-full"
                  />
                ) : (
                  Admin?.email
                )}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className=" gap-4 py-4 bg-[#E9F9FF]  rounded-[10px] w-[100%] relative">
        <div className="mt-2 text-center">
          <h2 className="text-[14px] text-main font-medium"> العنوان</h2>
          <hr className="mt-2 mb-4 text-[#C6E8FF]" />
          <div className="flex gap-48 items-center px-5 ">
            <div className="flex flex-col gap-1">
              <h4 className="text-label text-[14px] font-normal">الدولة </h4>
              <span className="text-main text-[16px] font-medium mt-1">
                {edit ? (
                  <input
                    type="text"
                    name="location"
                    value={editdata.location}
                    onChange={handleChange}
                    className="mt-2 p-3 h-9 w-full"
                  />
                ) : (
                  Admin?.location
                )}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <h4 className="text-label text-[14px] font-normal">المدينة</h4>
              <span className="text-main text-[16px] font-medium mt-1">
                {edit ? (
                  <input
                    type="text"
                    name="country"
                    value={editdata.country}
                    onChange={handleChange}
                    className="mt-2 p-3 h-9 w-full"
                  />
                ) : (
                  Admin?.country
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center">
        {edit ? (
          <div className="flex gap-3 ">
            <button
              onClick={() => setEdit(false)}
              className="bg-red-600 text-[14px] text-white w-fit py-2 px-4 rounded-sm"
            >
              الغاء
            </button>
            <button
              type="submit"
              onClick={() => {
                setEdit(true);
                handleSubmit();
              }}
              className="bg-[#129EC2] text-[14px] text-white w-fit py-2 px-4 rounded-sm"
            >
              تحديث
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              setEdit(true);
              handleEdit();
            }}
            className="bg-[#129EC2] text-[14px] text-white w-fit py-2 px-4 rounded-sm"
          >
            تعديل البيانات
          </button>
        )}
      </div>
    </div>
  );
};

export default Profile;
