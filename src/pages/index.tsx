import Specifications from "@/components/common/specifications";
import CustomPopup from "@/components/home/custom-popup";
import Hero from "@/components/home/hero-section";
import HeroSub from "@/components/home/hero-sub";
import Hero2 from "@/components/home/hero2";
// import Testimonials from "@/components/home/testimonials";
import { getLayout } from "@/components/layouts/layout";
import InfinityScroll from "./common/infinity-scroll";
import Link from "next/link";

export default function Home() {
  let data = {
    animateFile: "abtusanimation.json",
    desc: "At TechBees Hive Technologies, we are more than just a software development company – we are your dedicated partner in transforming ideas into high-quality, digital solutions. Whether you’re looking to create a dynamic web application, a feature-rich mobile app, or an enterprise-level software solution, we have the expertise and the commitment to turn your business vision into reality.We don’t just create software – we create growth.Our solutions help businesses across industries scale up, improve efficiency, and drive success in today’s competitive digital landscape.",
    buttonText: "Get Started",
    buttonNav: "/contact-us",
  };

  let specs = [
    {
      image: "custom-software-img.svg",
      title: "Custom Software Development",
      desc: "In today’s fast-paced world, one-size-fits-all solutions don’t work. That’s why we offer custom software development to build tailored solutions that meet your exact business needs. From web apps, mobile apps, to enterprise systems, we ensure that every solution is perfectly aligned with your goals, optimizing efficiency and maximizing results.",
      classprop: "w-52 mx-auto",
    },
    {
      image: "mobile-development-img.svg",
      title: "Mobile App Development",
      desc: "Mobile apps are no longer optional – they are a necessity for businesses that want to remain competitive. At TechBees Hive Technologies, we create innovative, feature-packed apps for both iOS and Android platforms that connect you directly with your customers, enhance engagement, and elevate your business to the next level.",
      classprop: "w-68 mx-auto",
    },
    {
      image: "web-development-img.svg",
      title: "Web Application Development",
      desc: "Imagine having a powerful, scalable, and user-friendly web platform that simplifies your business processes. We build applications that are dynamic, responsive, and optimized for performance, ensuring seamless experiences for your users, and driving business success. Whether you’re running an e-commerce site or a custom business tool, we have the expertise to bring your vision to life.",
      classprop: "w-72 mx-auto",
    },

    {
      image: "enterprise-software-img.svg",
      title: "Enterprise Software Solutions",
      desc: "Managing complex business operations? Our enterprise-level software solutions are designed to streamline your operations, boost productivity, and improve collaboration across departments. We offer CRM systems, ERP solutions, supply chain management, and more, helping you optimize every facet of your business.",
      classprop: "w-72 mx-auto",
    },
    {
      image: "ui-ux-img.svg",
      title: "UI/UX Design",
      desc: "The first impression matters! Our UI/UX design services focus on creating intuitive, visually compelling, and user-centric interfaces that ensure your customers enjoy an exceptional experience. When users love your app or website, they stay longer, engage more, and become loyal customers.",
      classprop: "w-68 mx-auto",
    },
    {
      image: "stock.png",
      title: "E-commerce Solutions",
      desc: "Expand your business with a robust e-commerce platform that offers seamless shopping experiences for your customers. At TechBees Hive Technologies, we design and develop customized online stores, complete with secure payment gateways, inventory management, and user-friendly interfaces. Let us help you unlock the potential of digital commerce and boost your online sales.",
      classprop: "w-68 mx-auto",
    },


  ];

  let data2 = {
    animateFile: "businesswoman.json",
  };

  let data3 = {
    animateFile: "buildingapps.json",
    desc: "Partner with TechBeesHive Technologies for all your software development needs and let us transform your ideas into reality. Contact us today to discuss your project requirements and take the first step towards digital success!",
    buttonText: "Contact Us",
    buttonNav: "/contact-us",
  };

  const frontEndStack = [
    { name: "Next JS", image: "/front-end/Next.js.png" },
    { name: "Angular", image: "/front-end/Angular.png" },
    { name: "React", image: "/front-end/React.png" },
    { name: "Vue", image: "/front-end/Vue.js.png" },
    { name: "HTML", image: "/front-end/HTML5.png" },
    { name: "CSS", image: "/front-end/CSS3.png" },
    { name: "Bootstrap", image: "/front-end/Bootstrap.png" },
    { name: "Tailwind", image: "/front-end/Tailwind CSS.png" },
    { name: "TypeScript", image: "/front-end/TypeScript.png" },
    { name: "TypeScript", image: "/app/Dart.png" },
    { name: "TypeScript", image: "/app/Flutter.png" },
    { name: "Vue", image: "/clients/wordpress.png" },

  ];
  const backEndStack = [
    { name: "Next JS", image: "/back-end/Laravel.png" },
    { name: "Angular", image: "/back-end/Django.png" },
    { name: "React", image: "/back-end/Node.js.png" },
    { name: "Vue", image: "/back-end/Python.png" },
    { name: "HTML", image: "/back-end/Ruby.png" },
    { name: "React", image: "/back-end/MongoDB.png" },
    { name: "Vue", image: "/back-end/MySQL.png" },
  ];
  const partners = [
    { name: "AWS", image: "/clients/aws.png" },
    { name: "Azure   ", image: "/clients/azure-cloud.png" },
    { name: "Stripe", image: "/clients/stripe.png" },
    { name: "Shiprocket", image: "/clients/rocket.png" },
    { name: "Razorpay", image: "/clients/razorpay-icon.webp" },
    { name: "Twiliio", image: "/clients/twiliio.png" },
    { name: "Firebase", image: "/clients/fire.png" },
    { name: "Firebase", image: "/clients/vercel.png" },
    { name: "Firebase", image: "/clients/google-cloud.png" },
    { name: "Vue", image: "/clients/netlify.png" },

  ];

  const logos = [
    { name: "BrandXChange", image: "/clients/Brand-X.png" },
    { name: "Mathura Mart   ", image: "/clients/mathuramart.png" },
    { name: "MFI", image: "/clients/mfi.png" },
    { name: "Mithraveda", image: "/clients/mithraveda.png" },
    { name: "Dirgayus", image: "/clients/dirgayus.jpg" },
    { name: "Takadim", image: "/clients/takadim.png" },
    { name: "IRAIRF", image: "/clients/irairf.png" },
    { name: "GowelMart", image: "/clients/gowelmart.png" },
    { name: "Bramha", image: "/clients/bramha.png" },
    { name: "Sri Balaji Holidays", image: "/clients/SriBalajiHolidays.jpg" },
    { name: "Crickbeez", image: "/clients/crick.jpg" },
    { name: "369 Wellness & Fitness", image: "/clients/369-Fit.png" },
    { name: "369 Skin Care", image: "/clients/skin.png" },
    { name: "MeMyFolks", image: "/clients/memy.png" },
    { name: "CyberAI", image: "/clients/cyber-ai.png" },
    { name: "TTBMATH", image: "/clients/disti  - Copy.png" },
    { name: "GOV Politician", image: "/clients/gov.webp" },
    { name: "Religion", image: "/clients/religionblack.webp" },
    { name: "Bangalore Anaesthesia Review Course", image: "/clients/clt-barc.webp" },
    { name: "BeakonRovers", image: "/clients/clt-beakonrovers.webp" },
    { name: "MSK Exports", image: "/clients/clt-msk.webp" },
    { name: "The Tasty Planet", image: "/clients/clt-ttp1.webp" },
    { name: "U-Care Beauty & Fashion Academy", image: "/clients/clt-u_care.webp" },
    { name: "Terebelo", image: "/clients/terebello2.webp" },
    { name: "So Petable", image: "/clients/pet.webp" },

  ]

  return (
    <main className="mb-12">
      {/* <CustomPopup /> */}
      <div className=" pt-8 max-xl:pt-18">
        <HeroSub {...data}>
          <h2 className="lg:text-4xl max-lg:text-3xl font-style max-lg:pt-5 leading-loose text-white font-bold lg:mt-10 mb-5  flex flex-col gap-1">
            <span>Welcome to </span>
            <span className="text-black/70 lg:text-6xl max-lg:text-4xl">TechBees hive</span>
            <span className="pl-2">Technologies ...!</span>
          </h2>
          <p className="lg:text-[26px] max-lg:text-xl text-black/70 font-medium pb-2">
            Your Partner for Digital Transformation
          </p>

        </HeroSub>
      </div>

      <div className="max-w-5xl py-6 m-auto">
        <h3 className="font-bold lg:text-4xl max-md:text-3xl  py-4 text-center">
          Your Partner for Comprehensive
          <span className="text-primary"> Software Solutions</span>
        </h3>
        <h4 className="font-semibold text-3xl py-4 text-center">What We Do.</h4>
      </div>

      <div className="max-w-6xl mx-auto">
        <Specifications specification={specs} />
      </div>

      <Hero {...data2}>
        <div className="max-w-lg -mb-10">
          <h2 className="text-4xl font-bold pb-4">
            Why Choose <span className="text-primary">TechBees hive </span>
            Technologies?
          </h2>
          {/* <p className="py-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Perspiciatis sunt dolore similique officia, nesciunt autem fugit
            animi possimus ipsum placeat voluptas et tempora laboriosam
            voluptates vitae dolorum? Animi, itaque doloremque? Lorem ipsum
            dolor sit amet consectetur adipisicing elit. Molestias, cum.
          </p> */}

          <ul className="max-w-lg">
            <li className="flex gap-2 py-2">
              🎯 <span>
                <span className="font-semibold">Proven Expertise : </span> With over 2+ years of experience, we’ve successfully delivered high-quality digital solutions to businesses of all sizes. Our team consists of industry experts, including developers, designers, and architects with 2 to 12 years of experience, ensuring that every project we handle is in capable hands.
              </span>
            </li>
            <li className="flex gap-2 py-2">
              🎯<span>
                <span className="font-semibold">Tailored Solutions for Every Business : </span>
                Your business is unique, and we treat it that way. We design customized solutions that are crafted to meet your specific challenges and business goals. Our consultative approach ensures that we understand your needs inside out and deliver a solution that drives real results.
              </span>
            </li>
            <li className="flex gap-2 py-2">
              🎯<span>
                <span className="font-semibold">Cutting-Edge Technology : </span>
                In today’s digital world, staying ahead of the curve is essential. We harness the latest technologies and frameworks to create solutions that are not only functional but also innovative, scalable, and future-proof.
              </span>
            </li>
            <li className="flex gap-2 py-2">
              🎯<span>
                <span className="font-semibold">End-to-End Services : </span>
                From initial consultation to project delivery and long-term support, we provide a comprehensive range of services. Whether you need a new app, software upgrades, or ongoing maintenance, we’re with you every step of the way.
              </span>
            </li>
            <li className="flex gap-2 py-2">
              🎯<span>
                <span className="font-semibold">Client-Focused Approach : </span>
                At TechBees Hive Technologies, our clients are our partners. We work closely with you to understand your requirements, provide transparent communication, and ensure that we exceed your expectations. Our goal is to establish a long-term relationship, where your success is our success.
              </span>
            </li>

          </ul>
        </div>
      </Hero>

      <Hero2 {...data3}>
        <h2 className="text-4xl font-bold pb-4 -mt-8">
          Empower Your Business with{" "}
          <span className="text-primary">TechBees hive</span> Technologies
        </h2>
      </Hero2>

      <div className="">
        <h2 className="text-5xl font-bold text-center pb-5">
          Our <span className="text-primary">Clients</span>
        </h2>
        <div className="">
          <div className="flex justify-end max-w-6xl mx-auto mb-5">
            <div className="relative w-20 h-20 group">
              <Link href="/our-works">
                <span className="absolute inset-0  animate-spin border-dashed border-2 opacity-0 group-hover:opacity-100 group-hover:transition-opacity group-hover:duration-500 border-primary rounded-full"></span>
                <span className="flex items-center justify-center w-full h-full text-primary font-bold">
                  View All
                </span>
              </Link>
            </div>

          </div>
          <InfinityScroll firstRow={logos} />
        </div>
      </div>
      <div className="mt-10">
        <h2 className="text-5xl font-bold text-center my-20">
          Our <span className="text-primary">Tech Stacks</span>
        </h2>
        <div className="flex flex-col gap-5">
          <InfinityScroll secondRow={frontEndStack} className={"!h-28 !w-28 !p-3"} />
          <InfinityScroll firstRow={backEndStack} className={"!h-28 !w-28 !p-3"} />
          <InfinityScroll secondRow={partners} className={"!h-28 !w-28 !p-3"} />
          {/* <InfinityScroll firstRow={frontEndStack} className={"!h-28 !w-28 !p-3"}/> */}
        </div>
      </div>


      {/* <Testimonials /> */}
    </main>
  );
}

Home.getLayout = getLayout;
