import React from 'react'

const Button = ({ Title }) => {
  return (
    <div className="rounded-[8px] border border-[#129EC2] px-3.5 py-2.5 w-fit">
      <h2 className="text-[#129EC2] text-[14px] font-medium"> {Title}</h2>
    </div>
  );
};

export default Button
