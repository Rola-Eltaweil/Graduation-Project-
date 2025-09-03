import React, { useState } from "react";
import toast from "react-hot-toast";
import { FaRegEdit, FaRegImages } from "react-icons/fa";
import { FiMinusCircle } from "react-icons/fi";
import { PostData } from "../utils/Api";

const UploadImage = ({ url, name, setPreviousFunc, multiple }) => {
  const [Uploading, setUploading] = useState(false);
  const selectedImages = [];

  const handleonChangefile = async (e, endpoint) => {
    try {
      const files = e.target.files;
      const formdata = new FormData();
      setUploading(true);
      for (let i = 0; i < files.length; i++) {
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
      const uploadingImage = await PostData(endpoint, formdata);
      if (uploadingImage) {
        console.log(uploadingImage, "Uploading");
        setPreviousFunc(uploadingImage?.data?.images);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className=" ">
      <div className="flex items-center justify-between  mt-8 ">
        <h2 className="text-[15px] text-main"> إضافة صورة</h2>
        <div className="flex gap-2 items-center">
          <FaRegEdit className="text-main cursor-pointer" />
          <FiMinusCircle className="text-main mt-1 cursor-pointer" />
        </div>
      </div>
      <div className="mt-3 bg-[#FAFEFF] border-2 border-gray-300 border-dotted  h-36 rounded-md ">
        <label
          htmlFor="images"
          className="text-gray-400 cursor-pointer text-[12px] capitalize flex flex-col gap-2 items-center justify-center h-full"
        >
          <FaRegImages className="text-[40px] text-gray-400" />
          Upload Panorama image{" "}
          <input
            multiple={multiple}
            id="images"
            type="file"
            className="h-full w-full hidden"
            name={name}
            onChange={(e) => handleonChangefile(e, url)}
            url={url}
          />
        </label>
      </div>
    </div>
  );
};

export default UploadImage;
