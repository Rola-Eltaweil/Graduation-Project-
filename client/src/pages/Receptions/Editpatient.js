import React, { useState, useContext, useEffect } from "react";
import { Stepper, Step, StepLabel, Button, Box } from "@mui/material";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { patientcontext } from "../../context/patient";
import { Delete, EditData, GetData } from "../../common/api";
import { BaseURL, Endpoint } from "../../common/routes";
import { diseases } from "../../DummyData/data";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { IoIosClose } from "react-icons/io";
import UploadImage from "../../components/UploadImage";

const Editpatient = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [previos, setprevious] = useState([]);
  const { getallpatient } = useContext(patientcontext);
  const navigate = useNavigate();
  const [patientone, setpatientone] = useState([]);
  const { IdNumber } = useParams();

  const steps = ["بيانات شخصية", "صحة عامة", "الحالة التشخيصية "];
  const [formData, setFormData] = useState({
    IdNumber: "",
    name: "",
    age: "",
    mobile: "",
    emergency_mobile: "",
    location: "",
    gender: "",
    diseases: [],
    sensetivity: [],
    content: "",
    condition: "",
    images: [],
    diagnosis: [],
  });

  useEffect(() => {
    Getbyid();
  }, [IdNumber]);

  const Getbyid = async () => {
    try {
      const Getdata = await GetData(
        `${Endpoint.getpatienById.url}/${IdNumber}`
      );
      if (Getdata) {
        const Pateint = Getdata?.data?.data;
        setpatientone(Pateint);
        setprevious(Pateint.images);
        setFormData((prev) => ({
          ...prev,
          name: Pateint.name || "",
          IdNumber: Pateint.IdNumber || "",
          age: Pateint.age || "",
          mobile: Pateint.mobile || "",
          emergency_mobile: Pateint.emergency_mobile || "",
          location: Pateint.location || "",
          gender: Pateint.gender || "",
          diagnosis: Pateint.diagnosis || [],
          diseases: Pateint.diseases || [],
          sensetivity: Pateint.sensetivity || [],
          content: Pateint.content || "",
          condition: Pateint.condition || "",
          images: Pateint.images || [],
        }));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const sensetivity = ["بنسلين", "انسولين", "بنج"];
  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const onchangediagnosis = (e) => {
    const diagnosis = e.target.value;
    setFormData((prev) => ({
      ...prev,
      diagnosis: diagnosis,
    }));
  };

  const handleChange = (e) => {
    const { value, name } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const HandleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (
        !/^\d{10}$/.test(formData.mobile) ||
        !/^\d{10}$/.test(formData.emergency_mobile)
      ) {
        return toast.error("يرجى إدخال رقم هاتف مكوّن من 10 أرقام فقط", {
          style: { fontSize: "14px", fontWeight: 600 },
        });
      }
      const updatedpatient = await EditData(
        `${Endpoint.updatepatient.url}/${IdNumber}`,
        formData,
        { withCredentiales: true }
      );
      if (updatedpatient) {
        toast.success("تم تحديث الحالة بنجاح ");
        navigate("/dashboard/Reception");
        getallpatient();
      }
    } catch (error) {
      toast.error(error.response.data.message, {
        style: { fontSize: "14px", fontWeight: 600 },
      });
    }
  };

  const setPreviousFunc = (previewArr) => {
    setprevious(previewArr)
      setFormData((old) => ({
        ...old,
        images: previewArr,
      }));

  };

  const handleDelete = async (image, index) => {
    try {
      const deletdImage = await Delete(
        `${Endpoint.DeleteImagecloudinary.url}?image=${image}`
      );
      if (deletdImage) {
        console.log(deletdImage);
        toast.success("تم حذف الصورة بنجاح");
      }
      const filterdata = previos.filter((_, i) => i !== index);
      setprevious(filterdata);
      setFormData((prev)=>({
        ...prev,
        images:filterdata
      }))
    } catch (err) {
      console.log(err);
    }
  };
  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <>
            <div className="flex flex-col  gap-7 ">
              <div className="flex gap-8">
                <div className="">
                  <div>
                    <label className="text-[#000000A3] text-[16px]">
                      رقم الحالة
                    </label>
                  </div>
                  <input
                    type="text"
                    name="IdNumber"
                    value={formData.IdNumber}
                    onChange={handleChange}
                    className="mt-2 h-[55px] p-3  w-[336px]"
                  />
                </div>
                <div className="">
                  <div>
                    <label className="text-[#000000A3] text-[16px]">
                      إسم المريض*
                    </label>
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-2 h-[55px] p-3  w-[600px]"
                  />
                </div>
              </div>
              <div className="flex gap-8">
                <div className="">
                  <div>
                    <label className="text-[#000000A3] text-[16px]">
                      عمر المريض*
                    </label>
                  </div>
                  <input
                    type="text"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className=" mt-2 h-[55px] p-3 w-[336px]"
                  />
                </div>
                <div className="">
                  <div>
                    <label className="text-[#000000A3] text-[16px]">
                      رقم هاتف المريض*
                    </label>
                  </div>
                  <input
                    type="text"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    className=" mt-2  h-[55px] p-3  w-[600px]"
                  />
                </div>
              </div>

              <div className="flex gap-8">
                <div className="">
                  <div>
                    <label className="text-[#000000A3] text-[16px]">
                      رقم هاتف الطوارئ*
                    </label>
                  </div>
                  <input
                    type="text"
                    name="emergency_mobile"
                    value={formData.emergency_mobile}
                    onChange={handleChange}
                    className=" mt-2  h-[55px] p-3 w-[600px]"
                  />
                </div>
              </div>

              <div className="flex gap-6 ">
                <div className="flex flex-col mt-1">
                  <label className="text-[#000000A3] text-[16px]">
                    موقع المريض*
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className=" text-center  mt-2  h-[55px] p-3  w-[97px]"
                  />
                </div>

                <div className="flex flex-col items-start  gap-4">
                  <div>
                    <label className="text-[#000000A3] text-[16px]">
                      جنس المريض*
                    </label>
                  </div>
                  <div className="flex gap-3 items-center">
                    <div className="flex gap-2 items-center">
                      <input
                        value={"ذكر"}
                        onChange={handleChange}
                        type="radio"
                        name="gender"
                        className="square-radio"
                        checked={formData.gender === "ذكر"}
                      />
                      <div>
                        <label className="text-[#053E5B]">ذكر</label>
                      </div>
                    </div>
                    <div className="flex gap-2 items-center">
                      <div className=" ">
                        <input
                          value={`أنثى`}
                          onChange={handleChange}
                          type="radio"
                          name="gender"
                          className="square-radio"
                          checked={formData.gender === "أنثى"}
                        />
                      </div>
                      <div>
                        <label className="text-[#053E5B]">أنثى</label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        );
      case 1:
        return (
          <>
            <div className="grid grid-cols-3">
              {diseases?.map((disease, index) => (
                <React.Fragment key={index}>
                  <label className="flex items-center gap-2 text-gray-400">
                    <input
                      type="checkbox"
                      name="diseases"
                      value={disease}
                      checked={formData.diseases.includes(disease)}
                      onChange={(e) => {
                        const { checked, value } = e.target;
                        setFormData((prev) => {
                          let updatedDiseases = [...prev.diseases];
                          if (checked) {
                            updatedDiseases.push(value);
                          } else {
                            updatedDiseases = updatedDiseases.filter(
                              (d) => d !== value
                            );
                          }
                          return { ...prev, diseases: updatedDiseases };
                        });
                      }}
                      className="peer"
                    />
                    <span className="peer-checked:text-blue-900 pb-1.5 mt-1.5">
                      {disease}
                    </span>
                  </label>

                  {(index + 1) % 3 === 0 && (
                    <div className="col-span-3">
                      <hr className="border-[#C6E8FFA3] my-2" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="mt-4 border-t border-b border-[#C6E8FFA3] py-3">
              <span className="peer-checked:text-blue-900 pb-1.5 mt-1.5">
                حساسية
              </span>
              <div className="flex gap-8">
                {sensetivity?.map((sensetivity, index) => (
                  <label
                    key={index}
                    className="flex items-center gap-2 text-gray-400"
                  >
                    <input
                      type="checkbox"
                      value={sensetivity}
                      checked={formData.sensetivity.includes(sensetivity)}
                      onChange={(e) => {
                        const { value, checked } = e.target;
                        setFormData((prev) => {
                          let updatedsensitivity = [...prev.sensetivity];
                          if (checked) {
                            updatedsensitivity.push(value);
                          } else {
                            updatedsensitivity = updatedsensitivity.filter(
                              (d) => d !== value
                            );
                          }
                          return { ...prev, sensetivity: updatedsensitivity };
                        });
                      }}
                      className="peer"
                    />
                    <span className="peer-checked:text-blue-900 pb-1.5 mt-1.5">
                      {sensetivity}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </>
        );
      case 2:
        return (
          <Box>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <input
                  onChange={onchangediagnosis}
                  checked={formData?.diagnosis === "عصب جنب"}
                  className="cursor-pointer"
                  type="radio"
                  value="عصب جنب"
                  name="diagnosis"
                />
                <label className="text-[16px] text-main font-medium">
                  عصب جنب
                </label>
              </div>
              <div className="flex items-center gap-3">
                <input
                  onChange={onchangediagnosis}
                  checked={formData?.diagnosis === "حشوة تجميلية"}
                  className="peer cursor-pointer"
                  type="radio"
                  value="حشوة تجميلية"
                  name="diagnosis"
                />
                <label className="text-[16px] text-main font-medium">
                  حشوة تجميلية{" "}
                </label>
              </div>
              <div className="flex items-center gap-3 ">
                <input
                  onChange={onchangediagnosis}
                  checked={formData?.diagnosis === "حشوات ليزر جنب"}
                  className="peer cursor-pointer"
                  type="radio"
                  value="حشوات ليزر جنب"
                  name="diagnosis"
                />
                <label className="text-[16px] text-main font-medium">
                  {" "}
                  حشوات ليزر جنب
                </label>
              </div>
              <div className="col-span-3">
                <hr className=" border-[#C6E8FF] " />
              </div>
              <div className="flex items-center gap-3">
                <input
                  onChange={onchangediagnosis}
                  checked={formData?.diagnosis === "تنظيف أسنان وجير"}
                  className="peer"
                  type="radio"
                  value="تنظيف أسنان وجير"
                  name="diagnosis"
                />
                <label className="text-[16px] font-medium text-main">
                  {" "}
                  تنظيف أسنان وجير
                </label>
              </div>
              <div className="flex items-center gap-3">
                <input
                  onChange={onchangediagnosis}
                  checked={formData?.diagnosis === "علاج اطفال"}
                  className="peer cursor-pointer"
                  type="radio"
                  value="علاج اطفال"
                  name="diagnosis"
                />
                <label className="text-[16px] font-medium text-main">
                  {" "}
                  علاج أطفال
                </label>
              </div>

              <div className="flex items-center gap-3">
                <input
                  onChange={onchangediagnosis}
                  checked={formData?.diagnosis === "تعويض سن بجسر"}
                  className="peer cursor-pointer"
                  type="radio"
                  value="تعويض سن بجسر"
                  name="diagnosis"
                />
                <label className="text-[16px] font-medium text-main">
                  {" "}
                  تعويض سن بجسر
                </label>
              </div>
              <div className="col-span-3">
                <hr className=" border-[#C6E8FF] " />
              </div>
              <div className="flex items-center gap-3">
                <input
                  onChange={onchangediagnosis}
                  checked={
                    formData?.diagnosis ===
                    "تركيبات سنية متحركة ضبة أو تركيبات جزئية متحركة "
                  }
                  className="peer cursor-pointer"
                  type="radio"
                  value="تركيبات سنية متحركة ضبة أو تركيبات جزئية متحركة "
                  name="diagnosis"
                />
                <label className="text-[16px] text-main font-medium whitespace-nowrap">
                  {" "}
                  تركيبات سنية متحركة ضبة أو تركيبات جزئية متحركة
                </label>
              </div>
              <div className="col-span-3">
                <hr className=" border-[#C6E8FF] " />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              <UploadImage
                multiple={true}
                name={"images"}
                url={`${BaseURL}/api/patient/uploadImage`}
                setPreviousFunc={setPreviousFunc}
              />
              <div className="mt-16">
                {previos?.map((image, index) => (
                  <div key={index} className="relative">
                    <div className="absolute  text-white  rounded-full z-10">
                      <IoIosClose
                        className="absolute top-[-8px] right-[-2px] bg-red-500  h-4 w-4 rounded-full cursor-pointer"
                          onClick={() => handleDelete(image,index)}
                      />
                    </div>
                    <LazyLoadImage
                      wrapperProps={{
                        style: { transitionDelay: "1s" },
                      }}
                      name="images"
                      key={index}
                      effect="blur"
                      src={image} // required
                      className="h-36 rounded-md object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Box>
        );

      default:
        return "خطوة غير معروفة";
    }
  };

  return (
    <Box
      sx={{
        mt: 5,
        backgroundColor: "#E9F9FF",
        padding: "77px",
        marginRight: "-10px",
        borderRadius: "16px",
      }}
    >
      <h2 className="text-center mb-1 text-main">{steps[activeStep]} </h2>
      <Stepper
        activeStep={activeStep}
        sx={{ maxWidth: "400px", margin: "auto", marginBottom: "70px" }}
      >
        {steps.map((label, index) => (
          <Step key={index}>
            <StepLabel sx={{}}></StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box sx={{ mt: 4 }}>{renderStepContent(activeStep)}</Box>

      <Box
        sx={{
          display: "flex",
          gap: "12px",
          justifyContent: "center",
          alignItems: "center",
          mt: 3,
          width: "100%",
        }}
      >
        <Button
          disabled={activeStep === 0}
          onClick={handleBack}
          sx={{
            border: "1px solid #129EC2",
            padding: "12px 140px",
            fontSize: "16px",
            color: "#129EC2",
            fontFamily: "Alexandria",
          }}
        >
          السابق
        </Button>
        {activeStep < steps.length - 1 ? (
          <div className="">
            <Button
              onClick={handleNext}
              sx={{
                backgroundColor: "#129EC2",
                padding: "12px 140px",
                fontSize: "16px",
                color: "white",
                fontFamily: "Alexandria",
              }}
            >
              التالي
            </Button>
          </div>
        ) : (
          <Button
            onClick={HandleSubmit}
            sx={{
              backgroundColor: "#129EC2",
              padding: "12px 140px",
              fontSize: "16px",
              color: "white",
              fontFamily: "Alexandria",
            }}
          >
            تحديث الحالة
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default Editpatient;
