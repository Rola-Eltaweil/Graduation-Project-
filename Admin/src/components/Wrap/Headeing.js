import React, { useContext, useEffect } from 'react'
import { Admincontext } from '../../context/admin';

const Headeing = () => {
  const { Admin, GetAdminDetails } = useContext(Admincontext);

  useEffect(()=>{
    GetAdminDetails()
  },[])
  return (
    <div>
      <div className="flex justify-between items-center">
        <h3 className="text-[28px] text-[#053E5B]">لوحة تحكم الادمن</h3>
      </div>
      <div className="pt-3">
        <p className="text-[18px]">أهلا بك د. {Admin?.username} 👋</p>
        <p className="text-[#053E5B80] mt-1 text-[10px]">
          يمكنك متابعة الحالات التي تم تعيينها للطلاب
        </p>
      </div>
    </div>
  );
};

export default Headeing
