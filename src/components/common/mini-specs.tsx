import Image from 'next/image';
import React from 'react';

function MiniSpecifications() {
    let specs = [
        {
            "image" : "storesicon.svg",
            "desc" : "Lorem ipsum dolor sit, amet consectetur adipisicing.",
            "classprop" : "w-36 pb-6 items-center m-auto"
        },
        {
            "image" : "ordericon.svg",
            "desc" : "Lorem ipsum dolor sit, amet consectetur adipisicing.",
            "classprop" : "w-52 pb-6 items-center m-auto"
        },
        {
            "image" : "integrationsicon.svg",
            "desc" : "Lorem ipsum dolor sit, amet consectetur adipisicing.",
            "classprop" : "w-56 pb-6 items-center m-auto"
        },
        {
            "image" : "oneplatformicon.svg",
            "desc" : "Lorem ipsum dolor sit, amet consectetur adipisicing.",
            "classprop" : "w-64 pb-6 items-center m-auto"
        },
    ]
  return (
    <div
        data-aos="fade-up"
        data-aos-offset="100"
        data-aos-delay="50"
        data-aos-duration="1000"
        data-aos-mirror="true"
        data-aos-once="false"
        className="flex flex-wrap justify-center gap-10 items-end pb-12"
      >

        {
            specs?.map((v,i) => 
            <div key={i} className="w-72">
                <Image src={'/assets/images/'+v.image} alt="stores" height={235} width={160} className={v.classprop}/>
                <p>{v.desc}</p>
            </div>
            )
        }
      </div>
  )
}

export default MiniSpecifications