const CardServiceComponent = ({ img, content, title }) => {
  return (
    <div >
      <div className="flex flex-col justify-start bg-[#DFF8FC] h-[450px] p-2 border border-[#B3E3EE] rounded-[15px]">
        <div className="w-full flex justify-center items-center">
          <img
            src={img}
            className="w-full h-[260px] object-cover rounded-[10px]"
            alt={title}
          />
        </div>
        <div className="py-5">
          <h2 className="text-[#0A385A]">{title}</h2>
          <p className="text-[#7397AB] text-[12px] mt-4 pb-7">{content}</p>
        </div>
      </div>
    </div>
  );
};
export default CardServiceComponent;