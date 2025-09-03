import { Dialog, DialogContent } from '@mui/material';
import React from 'react'
// import img from '../../../assets/Rectangle 82.png'
// import img2 from '../../../assets/Ellipse 12.png'
import { AiOutlinePhone } from 'react-icons/ai';
import { IoClose } from "react-icons/io5";

const DialogStudent = () => {
     const [open, setOpen] = React.useState(false);
     const handleClickOpen = () => {
       setOpen(true);
     };

     const handleClose = () => {
       setOpen(false);
     };


  return (
    <React.Fragment>
      <button variant="outlined" onClick={handleClickOpen}>
        عرض التقرير
      </button>
      <Dialog
        fullWidth
        maxWidth="md"
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description "
      >
        <DialogContent className="dialog">
          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-0.5">
              <h2 className="text-[20px] font-medium text-main">
                تقرير الحالة
              </h2>
              <p className="text-[#053E5B80] text-[10px] font-normal">
                هنا تستطيع تقييم او تحميل التقرير 📁{" "}
              </p>
            </div>
            <div className="bg-[#CBCBCB47] p-1 rounded-full cursor-pointer hover:bg-gray-200 transition-all">
              <IoClose className="h-4 w-4" onClick={handleClose} />
            </div>
          </div>
          <hr className="text-[#C6E8FFA3] w-[40%] mt-2" />
          <div className="flex gap-3 px-16 py-4 items-center justify-center h-auto">
            <div className="flex flex-col gap-2 w-[70%] h-auto ">
              <div className=" w-[100%] border border-[#33DDF8] rounded-[16px]">
                <img
                  src={'img'}
                  alt=""
                  className="h-[120px] rounded-md w-full object-cover "
                />
              </div>
              <div className=" w-[100%] border bg-[#E9F9FF] rounded-[16px] flex items-center gap-3 px-7 py-2">
                <img
                  src={'img2'}
                  alt=""
                  className="rounded-full h-14 w-14  object-cover border-2 border-[#129EC2] "
                />
                <div className="flex flex-col gap-1">
                  <h2 className="text-main font-medium text-[14px] whitespace-nowrap">
                    محمد الخالدي
                  </h2>
                  <p className="text-[#053E5B94] font-medium text-[13px]">
                    طالب سنة اولى
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#E9F9FF] flex  h-auto px-2 rounded-[16px]  pt-4 pb-4 w-[100%] ">
              <div className=" p-2  h-full w-[100%]">
                <div className="flex justify-start items-center gap-4  ">
                  <div className="flex  gap-2">
                    <AiOutlinePhone className="h-5 w-7 text-secondary" />
                    <div className="flex flex-col gap-3">
                      <p className="text-[10px] text-[#053E5B94] font-semibold">
                        إسم المريض:
                      </p>
                      <h2 className="text-[12px] text-main">محمد الخالدي</h2>
                    </div>
                  </div>
                  <div className="flex  gap-2">
                    <AiOutlinePhone className="h-5 w-7 text-secondary" />
                    <div className="flex flex-col gap-3">
                      <p className="text-[10px] text-[#053E5B94] font-semibold">
                        العمر:
                      </p>
                      <h2 className="text-[12px] text-main"> 26 سنة</h2>
                    </div>
                  </div>
                  <div className="flex  gap-2">
                    <AiOutlinePhone className="h-5 w-7 text-secondary" />
                    <div className="flex flex-col gap-3">
                      <p className="text-[10px] text-[#053E5B94] font-semibold">
                        رقم الهاتف:
                      </p>
                      <h2 className="text-[12px] text-main"> 0593344033</h2>
                    </div>
                  </div>
                </div>
                <div className="flex mt-3 gap-2">
                  <AiOutlinePhone className="h-5 w-7 text-secondary" />
                  <div className="flex flex-col gap-3">
                    <p className="text-[10px] text-[#053E5B94] font-semibold">
                      الحالة المرضية:
                    </p>
                    <h2 className="text-[12px] text-main">
                      تبييض أسنان وتعديل تقويم و حشوة عصب
                    </h2>
                  </div>
                </div>
                <div className="flex mt-3 gap-2">
                  <AiOutlinePhone className="h-5 w-7 text-secondary" />
                  <div className="flex flex-col gap-3">
                    <p className="text-[10px] text-[#053E5B94] font-semibold">
                      تعليمات خاصة:
                    </p>
                    <h2 className="text-[12px] text-main">
                      المريض يعاني من أمراض مزمنة بالإضافة إلى انه مدخن.{" "}
                    </h2>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#E9F9FF] rounded-[10px] p-3  w-[80%] m-auto">
            <h2 className="text-[16px] font-medium text-[#658CA0] mb-2">
              تقرير الحالة:
            </h2>
            <div className="flex  items-center gap-3 text-[#000000A3] h-auto w-full bg-[#f4fcff] p-2 border border-[#053E5B3D] rounded-[10px] ">
              <div className="w-[80%] h-auto">
                <img
                  src={'img'}
                  alt=""
                  className="h-20 object-cover rounded-[4px] w-full"
                />
              </div>
              <div>
                <p className="text-[12px] w-[90%]">
                  المريض يعاني من حساسية شديدة و يحتاج لرعاية مستمرة المريض
                  يعاني من حساسية شديدة و يحتاج لرعاية مستمرةالمريض يعاني من
                  حساسية شديدة و يحتاج لرعاية مستمرةالمريض يعاني من حساسية شديدة
                  و يحتاج لرعاية مستمرةالمريض يعاني من حساسية{" "}
                </p>
              </div>
            </div>
          </div>

          <button className="text-[#129EC2] border border-[#129EC2] text-[16px] py-3 w-[80%]  rounded-[8px] flex justify-center items-center mt-6   gap-3 m-auto">
            تنزيل التقرير
          </button>
        </DialogContent>
      </Dialog>
    </React.Fragment>
  );
}

export default DialogStudent
