import React from "react";
import { getLayout } from "@/components/layouts/layout";
import Hero from "@/components/home/hero-section";
import Specifications from "@/components/common/specifications";
import MiniSpecifications from "@/components/common/mini-specs";
import Head from "next/head";
import { Quote1Icon, Quote2Icon } from "@/components/icons/all-icons";
import AboutSec from "@/components/home/about-sec";
import Image from "next/image";

function AboutUs() {
  let data = {
    animateFile: "connectinganimation.json",
    animationImage1: "/assets/images/about (2).jpg",
    animationImage2: "/assets/images/about (1).jpg",
    desc: "Founded in September 2022, TechBeesHive Technologies is a dynamic and thriving software development company located in Krishnagiri. With a passion for technology and a vision to empower local talent, we have been delivering exceptional software solutions to clients worldwide.",
    buttonText: "Contact Us",
    buttonNav: "/contact-us",
  };

  let data2 = [
    {
      image: "bussinessagilityicon.svg",
      title: "Our Approach",
      desc: "We believe in a collaborative and inclusive approach to software development. By fostering an environment that encourages learning, creativity, and teamwork, we empower our talented professionals to bring their unique skills and perspectives to every project. Our focus is not only on delivering cutting-edge solutions but also on creating a positive impact on society by nurturing local talent and fostering sustainable growth.",
      classprop: "w-64 mx-auto pb-4",
    },
    {
      image: "professionalteamicon.svg",
      title: "Local Talent Development",
      desc: "One of our primary goals is to tap into the incredible potential of local talent in Krishnagiri. We actively recruit and mentor talented individuals from the region, providing them with the necessary training, exposure, and resources to excel in the ever-evolving field of technology. By offering employment opportunities, internships, and skill development programs, we aim to empower local talent and contribute to the growth and prosperity of our community.",
      classprop: "w-52 mx-auto pb-4 max-lg:pt-12",
    },
    {
      image: "unifiedexperienceicon.svg",
      title: "Successful Projects",
      desc: "Since our inception, we have successfully completed numerous projects across various industries, ranging from small businesses to large enterprises. Our expertise spans custom software development, web and mobile application development, enterprise solutions, and UI/UX design. Through our innovative solutions, we have helped businesses streamline their operations, enhance customer experiences, and achieve their digital objectives.",
      classprop: "w-68 mx-auto pb-4 max-lg:pt-12",
    },
    {
      image: "intelligentcomponenticon.svg",
      title: "Commitment to Quality",
      desc: "At TechBeesHive Technologies, quality is at the core of everything we do. We adhere to industry best practices and follow a rigorous quality assurance process to ensure that our software solutions are robust, secure, and user-friendly. We strive for excellence in every project and believe that our success is measured by the success of our clients.",
      classprop: "w-52 mx-auto pb-4 max-lg:pt-12",
    },
  ];

  let data3 = {
    animateFile: "intelligentretail.json",
    desc: "Whether you are a client looking for innovative software solutions or a talented individual seeking a platform to showcase your skills, we invite you to join us on this exciting journey. Let's work together to unlock the potential of local talent, drive technological advancements, and make a positive impact in the digital world.",
  };

  return (
    <div className="pt-20 px-2">
      <Hero {...data}>
        <h5 className="text-xl font-semibold pb-3  max-md:pt-20">Our Story</h5>
        <h2 className="lg:text-5xl max-md:text-3xl font-bold pb-5 leading-tight">
          Your Trusted{" "}
          <span className="text-primary">Software Development</span> Partner
        </h2>
      </Hero>

      <Specifications specification={data2} />

      {/* <MiniSpecifications /> */}

      <div
        data-aos="fade-up"
        data-aos-offset="100"
        data-aos-delay="50"
        data-aos-duration="1000"
        data-aos-mirror="true"
        data-aos-once="false"
        className="max-w-[1380px]   mx-auto rounded-lg p-3 grid lg:grid-cols-2 max-md:grid-cols-1 grid-rows-1 gap-4 items-center "
      >
        <div className="w-full ">
          <Image
            src="/assets/images/vision.png"
            alt=""
            height={100}
            width={700}
            quality={100}
            className="object-cover lg:w-[500px] max-md:w-[300px]  rounded-xl"
          />
        </div>
        <div className="">
          <h4 className="text-4xl font-bold pb-4 ">Our <span className="text-primary">Mission</span></h4>
          <p className="">
            At TechBeesHive Technologies, our mission is to nurture and showcase
            the immense potential of local talent in Krishnagiri and beyond. We
            aim to bridge the gap between technology and talent by providing a
            platform for aspiring developers, designers, and engineers to shine
            and contribute to the digital revolution. Through our projects and
            initiatives, we strive to create a vibrant tech ecosystem that fuels
            innovation, growth, and opportunities for the local community.
          </p>
        </div>
      </div>

      <Hero {...data3}>
        <h2 className="text-4xl font-bold pb-5 leading-tight">
          Join Us in Driving{" "}
          <span className="text-primary">Technological Advancements</span> and
          Making a Positive Impact in the{" "}
          <span className="text-primary">Digital World.</span>
        </h2>
      </Hero>
    </div>
  );
}

export default AboutUs;
AboutUs.getLayout = getLayout;
