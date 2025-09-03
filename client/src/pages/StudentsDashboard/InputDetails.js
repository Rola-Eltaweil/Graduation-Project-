import React, { useEffect, useRef, useState } from 'react'

const InputDetails = ({ titleLabel, value }) => {
 const [inputWidth, setInputWidth] = useState(value); // عرض ابتدائي
 const spanRef = useRef(null);
      useEffect(() => {
        if (spanRef.current) {
          const width = spanRef.current.offsetWidth + 20; // 20 = padding إضافي
          setInputWidth(width);
        }
      }, [value]);

      const handlechange =()=>{
        
      }
  return (
    <div className="">
      <div>
        <label className="text-[#000000A3] text-[14px]">{titleLabel}</label>
      </div>

      {/* عنصر خفي فقط لقياس النص */}
      <span
        ref={spanRef}
        className="invisible absolute whitespace-pre text-[16px] px-3 py-4"
      >
        {value || " "}
      </span>

      <input
       onChange={handlechange}
        type="text"
        name="name"
        value={value}
        style={{ width: `${inputWidth}px` }}
        className="mt-2 text-[15px] h-[60px] p-2 transition-all text-center duration-200 border"
      />
    </div>
  );
};

export default InputDetails
