import React from "react";

function CourseDetails2({ data }: any) {
  return (   
    <div
        data-aos="fade-up"
        data-aos-offset="100"
        data-aos-delay="50"
        data-aos-duration="1000"
        data-aos-mirror="true"
        data-aos-once="false" 
       className="bg-slate-100 p-5 rounded-xl mx-auto max-w-md">
      <ul className="pt-3 max-w-xs mx-auto">
        {data?.map((v: any, i: any) => (
          <div key={i + "fe"}>
            <li className="py-2">{v?.p}</li>
          </div>
        ))}
      </ul>
      
    </div>
  );
}

export default CourseDetails2;
