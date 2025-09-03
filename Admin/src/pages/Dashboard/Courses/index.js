import React, { useContext, useEffect, useState } from 'react'
import { Admincontext } from '../../../context/admin';
import { PostDataAuth } from '../../../utils/Api';
import { Endpoints } from '../../../common/Api';
import {toast} from 'react-hot-toast'
import { CircularProgress } from '@mui/material';
import { IoIosArrowDown } from "react-icons/io";

const Addcourses = () => {
  const { doctors, GetAllDoctors } = useContext(Admincontext);
  const [loading,setloading]=useState(false)
  useEffect(()=>{
    GetAllDoctors();
  },[])
    const [formData, setformdata] = useState({
      code: "",
      courseName: "",
      academicyear: "",
      doctorId:"",
    });


    const handleChange = (e)=>{
        const {name,value}=e.target
        setformdata((prev)=>({
           ...prev,
           [name]:value
        }))
    }

    const handlesubmit = async(e)=>{
      e.preventDefault()
        try {
          setloading(true)
            const addcousre = await PostDataAuth(
              Endpoints.addcourse.url,
              formData
            );
            if(addcousre){
              toast.success(addcousre?.data.message,{style:{fontSize:'16px',fontWeight:600}})
              setformdata({
                code: "",
                courseName: "",
                academicyear: "",
                doctorId:"",
              });
            }
        } catch (error) {
            console.log(error)
        }finally{
          setloading(false)
        }
    } 

    const checkform =
      formData.code &&
      formData.courseName &&
      formData.academicyear &&
      formData.doctorId 

  return (
    <div>
      <form
        onSubmit={handlesubmit}
        className="mt-6  py-4 px-8 bg-[#E9F9FF] rounded-[10px] flex flex-col gap-6 "
      >
        <div className="flex gap-4">
          <div className="max-w-md w-full">
            <div>
              <label className="text-[#000000A3] text-[16px]">اسم المادة</label>
            </div>
            <input
              type="text"
              name="courseName"
              value={formData.courseName}
              onChange={handleChange}
              className="mt-2 p-3 w-full text-[16px]"
            />
          </div>
          <div className="max-w-md w-full">
            <div>
              <label className="text-[#000000A3] text-[16px]">كود المادة</label>
            </div>
            <input
              type="text"
              name="code"
              value={formData.code}
              onChange={handleChange}
              className="mt-2 p-3 w-full text-[16px]"
            />
          </div>
        </div>

        <div className="flex gap-4 mb-3">
          <div className="max-w-md w-full relative">
            <div>
              <label className="text-[#000000A3] text-[16px]">
                {" "}
                اسم الدكتور
              </label>
            </div>
            <select
              name="doctorId"
              value={formData.doctorId}
              onChange={handleChange}
              className="outline-none appearance-none  w-full mt-2 border border-gray-300 rounded-md p-3 text-[16px]"
            >
              <option>
                <em>None</em>
              </option>

              {doctors?.map((doctor) => (
                <option
                  className="text-main font-medium text-[14px]"
                  key={doctor?._id}
                  value={doctor._id}
                >
                  {doctor?.username}
                </option>
              ))}
            </select>
            <IoIosArrowDown className="absolute text-[16px] top-[60px] left-3 text-main" />
          </div>
          <div className="max-w-md w-full relative">
            <div>
              <label className="text-[#000000A3] text-[16px]">
                {" "}
                السنة الدراسية
              </label>
            </div>
            <select
              className="outline-none appearance-none  w-full mt-2 border border-gray-300 rounded-md p-3 text-[16px]"
              name="academicyear"
              value={formData?.academicyear}
              onChange={handleChange}
            >
              <option className="text-main font-medium">
                <em>None</em>
              </option>
              <option className="text-main font-medium">الثالثة</option>
              <option className="text-main font-medium">الرابعة</option>
              <option className="text-main font-medium">الخامسة</option>
            </select>
            <IoIosArrowDown className="absolute text-[16px] top-[60px] left-3 text-main" />
          </div>
        </div>
        {loading ? (
          <div className="flex justify-center items-center  bg-[#129EC2] rounded-[8px] text-white w-full max-w-md m-auto py-2.5 mt-2 mb-4">
            <CircularProgress color="inherit" size={24} />
          </div>
        ) : (
          <button
            disabled={!checkform}
            type="submit"
            className={`text-white ${
              checkform ? "bg-[#129EC2]" : "bg-[#129EC280]"
            } rounded-[8px] text-[16px] w-full max-w-md m-auto py-2.5 mt-2 mb-4 flex justify-center items-center`}
          >
            إضافة الكورس
          </button>
        )}
      </form>
    </div>
  );
}

export default Addcourses
