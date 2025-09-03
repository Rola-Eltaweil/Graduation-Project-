import React from "react";
import InstructionCard from "../../components/InstructionCard";
import img1 from "../Instructions/assets/back-in-time.png";
import pngwing from "../Header/assets/pngwing.com (4) 1.png";
import pngwing2 from "../Header/assets/pngwing.com (4) 2.png";

const Instructions = () => {
  return (
    <div className="pt-32 pb-24 container" id="instructions">
      <div className="bg-[#DFF8FC] rounded-[23px] p-6 md:p-10 relative overflow-hidden">
        <div className="text-center">
          <h2 className="text-[#0A385A] font-semibold text-[24px] sm:text-[28px] md:text-[32px]">
            الإرشادات
          </h2>
          <p className="text-[#7397AB] text-[14px] sm:text-[15px] w-full sm:w-[85%] md:w-[70%] lg:w-[35%] mb-5 mt-2 leading-6 font-light m-auto">
            لضمان حصولكم على أفضل تجربة طبية وخدمة مميزة، يُرجى اتباع الإرشادات
            التالية قبل زيارتكم للعيادة:
          </p>
        </div>

        {/* الصف الأول - ثلاث كروت */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-10">
          <InstructionCard
            title="الإلتزام بنظافة الفم"
            content="يُنصح بغسل الأسنان بالفرشاة والمعجون قبل الحضور لضمان فحص دقيق."
            icon={img1}
          />
          <InstructionCard
            title="الامتناع عن الطعام والشراب"
            content="في حالة العلاجات التي تتطلب تخديرًا موضعيًا أو عامًا، يُفضل عدم تناول الطعام قبل الموعد بعدة ساعات."
            icon={img1}
          />
          <InstructionCard
            title="الحضور في الوقت المحدد"
            content="لضمان حصولكم على أفضل تجربة طبية وخدمة مميزة، يُرجى اتباع الإرشادات التالية قبل زيارتكم للعيادة."
            icon={img1}
          />
        </div>

        {/* الصف الثاني - كرتين */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[100%] md:max-w-[80%] mx-auto">
          <InstructionCard
            title="الإبلاغ عن أي حالات طبية"
            content="يرجى إبلاغ الطبيب بأي أمراض مزمنة (مثل السكري أو ارتفاع ضغط الدم) أو حساسية من أدوية معينة."
            icon={img1}
          />
          <InstructionCard
            title="المتابعة بعد العمليات"
            content="بعد خلع الأسنان أو أي جراحة فموية، يُنصح بتجنب المشروبات الساخنة، وعدم البصق أو المضمضة بقوة خلال أول 24 ساعة."
            icon={img1}
          />
        </div>

        {/* الزخارف */}
        <div className="absolute left-6 top-8 hidden sm:block">
          <img src={pngwing} alt="" />
        </div>
        <div className="absolute right-[-40px] hidden sm:block">
          <img src={pngwing2} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Instructions;
