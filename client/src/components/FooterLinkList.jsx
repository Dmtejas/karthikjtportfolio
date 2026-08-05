const FooterLinkList = ({ heading, h1, h2, h3, h4 }) => {
  return (
    <div className="flex gap-x-9 h-full py-20">
      <div className="w-0.5 bg-gray-200"></div>
      <div className="flex flex-col gap-y-10 text-lg justify-between">
        <div className="flex  gap-x-3 items-center">
          <div className="w-2 h-2 rounded-full bg-blue-700"></div>
          <h1>{heading}</h1>
        </div>

        <div className="flex flex-col gap-y-3 justify-start items-start">
          <h1>{h1}</h1>
          <h1>{h2}</h1>
          <h1>{h3}</h1>
          <h1>{h4}</h1>
        </div>
      </div>
    </div>
  );
};

export default FooterLinkList;
