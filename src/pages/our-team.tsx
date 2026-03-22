import React from "react";
import Image from "next/image";
import { getLayout } from "@/components/layouts/layout";
import Hero from "@/components/home/hero-section";
import Careers from "./careers";
import Head from "next/head";

function OurTeam() {
  let data = {
    animateFile: "businessteam.json",
    desc: "TechBees hive Technologies is a team of highly skilled professionals passionate about technology and making a difference. We deliver exceptional results and innovative solutions for our clients. With diverse backgrounds, we collaborate to tackle complex challenges and stay at the forefront of advancements. Our cohesive team values open communication and fosters an inclusive environment. Join us to work on exciting projects, expand your skills, and grow professionally. We invest in your development through training, mentorship, and continuous learning opportunities. Together, we shape the future where talent meets innovation, embracing creativity, collaboration, and positive change. Let's unlock limitless possibilities and create a world where technology empowers us to shape a better tomorrow.",
    buttonText: "Join Our Team",
    buttonNav: "/contact-us",
  };

  const decTeamData = [
    { "image": "mohan-profile", "name": "Mohan G", "role": "Operations Head" },
    { "image": "jai-prakash-profile", "name": "Jayaprakash M", "role": "Sales Head" },
    { "image": "nareshnew-profile", "name": "Naresh", "role": "CFO" },
    { "image": "deva-new-profile", "name": "Devendiran", "role": "Senior Full-Stack Engineer" },
    { "image": "priyanka-new-profile", "name": "Priyanka R", "role": "Full-Stack Engineer" },
    { "image": "suganthi-profile", "name": "Suganthi", "role": "Lead Full-Stack Engineer" },
    { "image": "sakthivel-profile", "name": "Sakthivel", "role": "Lead App Development Engineer" },
    { "image": "dharsan", "name": "Dharsan", "role": "Lead Full-Stack Engineer" },
    { "image": "sri-profiles", "name": "Sridhar", "role": "Full-Stack Engineer" },
    { "image": "prasanth-profile", "name": "Prasanth", "role": "Full-Stack Engineer" },
    { "image": "gp-profile", "name": "Gnana Prakash", "role": "Quality Analyst" },
    { "image": "navins-profile", "name": "Naveen", "role": "Full-Stack Engineer" },
    { "image": "aswinn", "name": "Aswin", "role": "App Development Engineer" },
    { "image": "aswath-profile", "name": "Aswath", "role": "Full-Stack Engineer" },
    { "image": "dinesh-profile", "name": "Dinesh", "role": "UI/UX" },
    { "image": "abilash-profile", "name": "Abilash", "role": "Full-Stack Trainee" },
    { "image": "ruban-profile", "name": "Ruban Kumar", "role": "Full-Stack  Trainee" },
    { "image": "baskers-profile", "name": "Basker", "role": "Full-Stack Trainee" },

  ]


  return (
    <div className="pt-14 max-xl:pt-24">
      <Head>
        <title>Our Team</title>
      </Head>
      <Hero {...data}>

        <h5 className="text-xl font-semibold pb-3">Join Our Team</h5>
        <h2 className="text-5xl font-bold pb-5">
          <span className="text-primary">Empowering Innovation </span>Shaping a Better Tomorrow
        </h2>

      </Hero>

      <div className="">
        <h2 className="text-5xl font-bold text-center pb-14">
          Meet Our <span className="text-primary">Team</span>
        </h2>

        <div className="flex justify-center">
          <div

            className="border border-gray-400 rounded-lg p-6 py-10 px-16 shadow-xl flex flex-col items-center w-72 mb-10"
          >
            <Image
              src={"/our-team/sivas-profile.png"}
              alt={"Siva"}
              width={100}
              height={100}
              className="w-36 h-36 object-contain rounded-full bg-white border !shadow-sm"
            ></Image>
            <div className="text-md pt-4 pb-3 font-bold">{"Sivakumar S"}</div>
            <div className="role w-44 text-center">{"CTO"}</div>
          </div>

        </div>
        <div
          data-aos="fade-up"
          data-aos-offset="100"
          data-aos-delay="50"
          data-aos-duration="1000"
          data-aos-mirror="true"
          data-aos-once="true"
          className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 justify-items-center gap-y-10 text-center max-w-[1320px] mx-auto"
        >
          {decTeamData?.map((v: any, i: any) => (
            <div
              key={i}
              className="border border-gray-400 rounded-lg p-6 py-10 px-16 shadow-xl flex flex-col items-center"
            >
              <Image
                src={"/our-team/" + v?.image + ".png"}
                alt={v?.name}
                width={100}
                height={100}
                className="w-36 h-36 object-contain rounded-full bg-[#d3d3d3]"
              ></Image>
              <div className="text-md pt-4 pb-3 font-bold">{v?.name}</div>
              <div className="role w-44">{v?.role}</div>
            </div>
          ))}
        </div>
      </div>
      <h2 className="text-5xl font-bold text-center  my-20 ">
        Our <span className="text-primary">Careers</span>
      </h2>
      <Careers />
    </div>
  );
}

export default OurTeam;
OurTeam.getLayout = getLayout;
