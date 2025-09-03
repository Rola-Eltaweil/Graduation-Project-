import React, { useContext, useEffect, useState } from 'react'
import PatientDetails from '../../components/PatientDetails'
import InputDetails from './InputDetails';
import Button from './Button';
import { Endpoint } from '../../common/routes';
import { GetData } from '../../common/api';
import { patientcontext } from '../../context/patient';

const Datapatient = () => {
const {PatientcaseId, setPatientcaseId}=useContext(patientcontext)
const [patientDatabyid,setpatientDatabyid] =useState([])

useEffect(() => {
  getbyId();
}, [PatientcaseId]);

  const getbyId = async () => {
    try {
      const getbyidpatient = await GetData(
        `${Endpoint.GetbypatientcasebyId.url}/${PatientcaseId}`
      );
      if (getbyidpatient) {
        setpatientDatabyid(getbyidpatient?.data?.data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
      <div className="bg-[#E9F9FF] px-4 pt-6 pb-12 rounded-md w-full h-auto mt-4">
        <h2 className="text-[16px] text-main font-medium">بيانات شخصية</h2>
        <hr className="mt-3 mb-1 text-secondary" />
        <div className="flex gap-4">
          <InputDetails
            titleLabel={"رقم الحالة"}
            value={patientDatabyid?.patientId?.IdNumber}
          />
          <InputDetails
            titleLabel={" إسم المريض"}
            value={patientDatabyid?.patientId?.name}
          />
          <InputDetails
            titleLabel={"  عمر المريض"}
            value={patientDatabyid?.patientId?.age}
          />
          <InputDetails
            titleLabel={"   رقم هاتف المريض"}
            value={patientDatabyid?.patientId?.mobile}
          />
          <InputDetails
            titleLabel={"   جنس المريض"}
            value={patientDatabyid?.patientId?.gender}
          />
        </div>
        <div className="flex gap-4 mt-3">
          <InputDetails
            titleLabel={" رقم هاتف للطوارئ"}
            value={patientDatabyid?.patientId?.emergency_mobile}
          />
          <InputDetails
            titleLabel={"   موقع المريض"}
            value={patientDatabyid?.patientId?.location}
          />
        </div>

        <div className="py-3">
          <h2 className="text-[16px] text-main font-medium"> صحة عامة</h2>
          <hr className="mt-2 mb-1 text-secondary" />
          <div className="flex gap-4 mt-4">
            {patientDatabyid?.patientId?.diseases.map((pat, index) => (
              <Button key={index} Title={pat} />
            ))}
          </div>
        </div>
        <div className="mt-2">
          <h2 className="text-[16px] text-main font-medium"> صورة بانورما ان وجد :</h2>
           {
            patientDatabyid?.patientId?.images.length > 0 ? (
              <img  src={patientDatabyid?.patientId?.images[0]} alt='' className='mt-2 h-32 w-50'/>
            ):(
              <p className='mt-2 text-[16px] text-secondary'> لا يوجد صورة بانوراما مرفقة للمريض</p>
            )
           }
        
        </div>
      </div>
  );
}

export default Datapatient
