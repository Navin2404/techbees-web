import React from "react";
import Link from "next/link";
import Lottie from "lottie-react";

const Hero = ({children, animateFile, buttonText, buttonNav, desc, svgicon}:any) => {
  return (
    <div className="flex flex-wrap justify-evenly max-xl:gap-14 items-center pb-8">
      <div
        data-aos="fade-right"
        data-aos-offset="100"
        data-aos-delay="50"
        data-aos-duration="1000"
        data-aos-mirror="true"
        data-aos-once="false"
        className="max-md:w-80 md:max-w-lg"
      >
        {children}
        {desc && <p>{desc}</p>}
        {buttonNav && buttonText && <Link href={buttonNav}>
          <button className="text-white button bg-primary hover:bg-primary/90 text-md rounded-full px-6 p-3 mt-6">
            {buttonText}
          </button>
        </Link>}
      </div>

      <Lottie
        data-aos="fade-left"
        data-aos-offset="100"
        data-aos-delay="50"
        data-aos-duration="1000"
        data-aos-mirror="true"
        data-aos-once="false"
        loop={true}
        animationData={require('../../../public/assets/lottie/'+animateFile)}
        className="max-w-2xl "
      />
    </div>
  );
};

export default Hero;
