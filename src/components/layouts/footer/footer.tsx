import {
  AddressIcon,
  CallIcon,
  EmailIcon,
} from "@/components/icons/footer-icons";
import { RightArrowIcon } from "@/components/icons/right-arrow-icon";
import socialIcons from "@/components/icons/social-icons";
import { getIcon } from "@/lib/get-icon";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

function Footer() {

  const year = new Date().getFullYear();
  const locations = {
    Krishnagiri: "21A, Phase 2, New Housing Board,Wahab Nagar, Krishnagiri,Tamil Nadu 635001",
    Mumbai: "Mumbai- 610, Opp Patel Park, Near Milan Subway, Vile Parle West, Mumbai 400056",
    USA: "+13177174732408 E, Costa Mesa Dr,Greenwood,Indiana - 46143",
    Malaysia: "LOT 232, 2ND FLOOR, MENARA NEW WORLD, JALAN RAJA CHULAN, KUALA LUMPUR, WILAYAH PERSEKUTUAN",
    Singapore: "#04-529,,Block 529,Woodlands Drive 14,Singapore 730529.",
  };

  type LocationKey = keyof typeof locations;


  const [activeLocation, setActiveLocation] = useState<LocationKey | null>("Krishnagiri");


  let socials = [
    {
      icon: "facebook-icon",
      link: "https://www.facebook.com/people/Techbeeshive/pfbid0djym51Sjvg8iqkvXbHPYbLQbZx5TuiX7yBGi28c1Xz5HkJsRgaxuuvhvE7wQ4SSxl/",
    },
    {
      icon: "x-twitter-icon",
      link: "https://twitter.com/Techbeeshive",
    },
    {
      icon: "instagram-icon",
      link: "https://www.instagram.com/techbeeshive/",
    },
    {
      icon: "linkedin-icon",
      link: "https://www.linkedin.com/in/techbees-hive-07016826a/",
    },
  ];

  let contact = {
    address: "",
    mail: "conatact@techbeeshivec.com",
    phone: "+91 43432 95003",
    phone2: "+91 80153 11592",
  };

  let navigation = [
    [
      { title: "About Us", link: "/about-us" },
      { title: "Our Story", link: "/our-story" },
      { title: "Courses", link: "/courses" },
    ],
    [
      { title: "Careers", link: "/careers" },
      { title: "Our Team", link: "/our-team" },
      { title: "Contact Us", link: "/contact-us" },
    ],
  ];

  return (
    <footer className="relative bg-[url('/assets/images/bg-footer.jpg')]">
      <div className="flex flex-col  px-4 pt-12 pb-5 md:px-28 items-center bottom-0  text-white ">
        <div className="grid grid-cols-12 max-md:gap-6 !w-full md:justify-between">
          <div className="w-56 md:col-span-3 col-span-12">
            <Image
              src={"/assets/images/techbeeslogofull.png"}
              alt="techbees-logo"
              width={200}
              height={200}
              className="inline-flex mb-2 bg-white p-1 rounded-md"
            />
            <p className="font-semibold pt-2">Building Your Dreams.</p>
            <div className="flex items-center gap-1">
              <svg
                viewBox="0 0 120 120"
                xmlns="http://www.w3.org/2000/svg"
                fill="#000000"
                aria-labelledby="customSVGTitle"
                className="h-10 w-10"
              >
                <title id="customSVGTitle">Custom SVG Icon</title>
                <style type="text/css">
                  {`
          .st0 { fill: #E9F6FF; }
          .st1 { fill: #FF7F8A; }
          .st2 { fill: #FFC54D; }
          .st3 { fill: #E8B04B; }
          .st4 { fill: #FFFFFF; }
        `}
                </style>
                <g>
                  <path
                    className="st0"
                    d="M94,17v86c0,2.4-1.9,4.3-4.3,4.3H30.3c-2.4,0-4.3-1.9-4.3-4.3V17c0-2.4,1.9-4.3,4.3-4.3h59.3C92.1,12.7,94,14.7,94,17z"
                  />
                  <g>
                    <polygon
                      className="st1"
                      points="89.2,90.8 81,94.9 72.7,90.8 62.6,111.2 68.9,110.5 72.2,116 81,98.5 89.8,116 93.1,110.5 99.4,111.2"
                    />
                    <circle className="st2" cx="81" cy="91.2" r="13.4" />
                    <circle className="st3" cx="81" cy="91.2" r="10.6" />
                  </g>
                  <g>
                    <path
                      className="st4"
                      d="M47.4,44.9h-9.9c-0.8,0-1.4,0.6-1.4,1.4s0.6,1.4,1.4,1.4h9.9c0.8,0,1.4-0.6,1.4-1.4S48.3,44.9,47.4,44.9z"
                    />
                    <path
                      className="st4"
                      d="M67.4,38.1H37.6c-0.8,0-1.4,0.6-1.4,1.4s0.6,1.4,1.4,1.4h29.9c0.8,0,1.4-0.6,1.4-1.4S68.3,38.1,67.4,38.1z"
                    />
                    <path
                      className="st4"
                      d="M67.4,32.3H37.6c-0.8,0-1.4,0.6-1.4,1.4c0,0.8,0.6,1.4,1.4,1.4h29.9c0.8,0,1.4-0.6,1.4-1.4S68.3,32.3,67.4,32.3z"
                    />
                    <path
                      className="st4"
                      d="M37.6,28.4h29.9c0.8,0,1.4-0.6,1.4-1.4s-0.6-1.4-1.4-1.4H37.6c-0.8,0-1.4,0.6-1.4,1.4S36.8,28.4,37.6,28.4z"
                    />
                  </g>
                  <g>
                    <path
                      className="st4"
                      d="M47.4,76.4h-9.9c-0.8,0-1.4,0.6-1.4,1.4s0.6,1.4,1.4,1.4h9.9c0.8,0,1.4-0.6,1.4-1.4S48.3,76.4,47.4,76.4z"
                    />
                    <path
                      className="st4"
                      d="M67.4,69.6H37.6c-0.8,0-1.4,0.6-1.4,1.4s0.6,1.4,1.4,1.4h29.9c0.8,0,1.4-0.6,1.4-1.4S68.3,69.6,67.4,69.6z"
                    />
                    <path
                      className="st4"
                      d="M67.4,63.8H37.6c-0.8,0-1.4,0.6-1.4,1.4s0.6,1.4,1.4,1.4h29.9c0.8,0,1.4-0.6,1.4-1.4S68.3,63.8,67.4,63.8z"
                    />
                    <path
                      className="st4"
                      d="M37.6,59.9h29.9c0.8,0,1.4-0.6,1.4-1.4s-0.6-1.4-1.4-1.4H37.6c-0.8,0-1.4,0.6-1.4,1.4S36.8,59.9,37.6,59.9z"
                    />
                  </g>
                </g>
              </svg>
              <span>DPIIT registered
              </span>
            </div>
            <div className=" inset-0 flex items-center ">
              <div className=" bg-opacity-20 h-10 w-80 animate-floats max-md:mb-10">
                <Image
                  src="/assets/images/bee.png"
                  className="hue-rotate-0 drop-shadow-2xl "
                  alt=""
                  height={100}
                  width={300}
                  quality={100}
                />
              </div>

            </div>

          </div>
          <div className=" flex flex-col items-center gap-1 md:col-span-3 col-span-12">
            <h2 className="text-lg font-bold uppercase mb-4">Useful Links</h2>
            <div className="flex items-center">
              <div className="flex flex-col gap-5">
                {navigation?.[0]?.map((v, i) => (
                  <Link
                    href={v?.link}
                    className="flex gap-1 items-center font-semibold"
                    key={i}
                  >
                    <RightArrowIcon /> {v?.title}
                  </Link>
                ))}
              </div>
              <div className="h-20 w-0.5 bg-white rounded-full mx-7 " />
              <div className="flex flex-col gap-5">
                {navigation?.[1].map((v, i) => (
                  <Link
                    href={v?.link}
                    className="flex gap-1 items-center font-semibold "
                    key={i}
                  >
                    <RightArrowIcon /> {v?.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="md:w-56 w-full text-left flex flex-col items-start md:col-span-3 col-span-12">
            <h6 className="mb-4 text-lg font-semibold uppercase text-center md:text-left">
              Contact
            </h6>

            <div className="mb-4 flex items-center">
              <EmailIcon className="mr-3 h-5 w-5" />
              <span>{contact?.mail}</span>
            </div>
            <div className="mb-4 flex items-center">
              <CallIcon className="mr-3 h-5 w-5" />
              <span>{contact?.phone}</span>
            </div>
            <div className="flex items-center">
              <CallIcon className="mr-3 h-5 w-5" />
              <span>{contact?.phone2}</span>
            </div>
          </div>
          <div className=" max-w-xl text-left flex flex-col items-start md:col-span-3 col-span-12">
            <h6 className="mb-4 text-lg font-semibold uppercase text-center md:text-left">
              Address
            </h6>
            {Object.keys(locations).map((location) => (
              <div
                key={location}
                className="rounded-lg shadow-md w-full"
              >
                <button
                  className="flex items-center justify-between w-full text-left backdrop-blur-lg pb-2 rounded-lg focus:outline-none  transition-all"
                  onClick={() =>
                    setActiveLocation(
                      activeLocation === location ? null : (location as LocationKey)
                    )
                  }
                >
                  <span className="text-white font-semibold">{location}</span>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform ${activeLocation === location ? "rotate-180" : ""}`}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06-.02L10 10.17l3.71-3.7a.75.75 0 011.06 1.06l-4 4a.75.75 0 01-1.06 0l-4-4a.75.75 0 01-.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {activeLocation === location && (
                  <div className="mt-2 w-full max-h-48  rounded-lg  py-1  backdrop-blur-3xl">
                    <p className="text-base capitalize">{locations[location as LocationKey]}</p>
                  </div>
                )}
              </div>
            ))}

          </div>


        </div>
        <div className="h-[2px] w-[250px]  md:w-[600px] rounded-full bg-white my-5" />
        <div className="flex justify-center gap-10">
          {socials?.map((v, i) => (
            <Link href={v?.link} key={i}>
              <Image
                src={`/assets/images/${v?.icon}.svg`}
                alt=""
                width={50}
                height={50}
                className="bg-white border-none rounded-full"
              ></Image>
            </Link>
          ))}
        </div>
      </div>
      <div className="bg-black py-5">
        {/* <Image src={``} alt="" width={100} height={100} className=""></Image> */}
        <div className="text-center">
          <span className="text-slate-200">© {year} Copyright: </span>
          <Link className="font-semibold text-white " href="/">
            TechBees Hive Technologies
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
