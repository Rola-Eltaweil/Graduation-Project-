import React from "react";
import CardServiceComponent from "./Cardservice";
import img1 from "./assets/Rectangle 18.png";
import img2 from "./assets/Rectangle 19.png";
import img3 from "./assets/Rectangle 23.png";

const Service = () => {
  return (
    <div className="container px-4 md:px-12" id="service">
      <div className="py-8">
        <h2 className="text-[#0A385A] font-semibold text-[32px]">الخدمات</h2>
        <p className="text-[#7397AB] text-[15px] md:w-[40%] w-full mb-10 mt-4 leading-6 font-light">
          نقدم مجموعة متكاملة من الخدمات الطبية لضمان صحتكم وراحتكم، باستخدام
          أحدث التقنيات وأعلى معايير الجودة.
        </p>
      </div>

      {/* Grid layout responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <CardServiceComponent
          title={" تنظيف الأسنان "}
          content={
            "تقدم عيادتنا خدمات تنظيف الأسنان بشكل شامل، حيث يقوم المتدربون الجامعيون بتطبيق تقنيات فعالة لإزالة البلاك وتفادي التسوس، مما يضمن لك صحة فموية جيدة."
          }
          img={img1}
        />
        <CardServiceComponent
          title={" حشوات الأسنان "}
          content={
            "نقدم خدمات حشوات الأسنان باستخدام مواد عالية الجودة، حيث يتمكن طلابنا من اكتساب المهارات اللازمة لعلاج تسوس الأسنان بطريقة آمنة وفعالة."
          }
          img={img2}
        />
        <CardServiceComponent
          title={"الفحوصات الدورية "}
          content={
            "تشمل خدماتنا الفحوصات الدورية التي تساعد في الكشف المبكر عن مشاكل الأسنان، مما يساهم في توفير العلاجات اللازمة قبل تفاقم الحالة."
          }
          img={img3}
        />
      </div>
    </div>
  );
};

export default Service;
