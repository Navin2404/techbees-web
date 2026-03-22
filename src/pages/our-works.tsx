import React from "react";
import { getLayout } from "@/components/layouts/layout";
import Hero from "@/components/home/hero-section";
import Specifications from "@/components/common/specifications";
import MiniSpecifications from "@/components/common/mini-specs";
import Head from "next/head";
import { Quote1Icon, Quote2Icon } from "@/components/icons/all-icons";
import AboutSec from "@/components/home/about-sec";
import Image from "next/image";
import ClientLogos from "@/components/common/client-logo";

function Services() {
    let data = {
        animateFile: "connectinganimation.json",
        animationImage1: "/assets/images/about (2).jpg",
        animationImage2: "/assets/images/about (1).jpg",
        desc: "At TechBeesHive Technologies, we specialize in providing a comprehensive range of software development services tailored to meet the unique needs of businesses worldwide. From custom software development and mobile app solutions to cloud integration and enterprise-level systems, we leverage cutting-edge technology to help businesses achieve their goals and stay ahead in a competitive digital landscape.",
        buttonText: "Contact Us",
        buttonNav: "/contact-us",
    };

    const clientGroups = [
        {
            type: "E-commerce",
            logos: [
                { name: "BrandXChange", image: "/clients/Brand-X.png" },
                { name: "Mathura Mart   ", image: "/clients/mathuramart.png" },
                { name: "MFI", image: "/clients/mfi.png" },
                { name: "Mithraveda", image: "/clients/mithraveda.png" },
                { name: "Dirgayus", image: "/clients/dirgayus.jpg" },
                { name: "USD FAB", image: "/clients/usd.png" },
            ],
            className: "col-span-12"
        },
        {
            type: "Billing Software",
            logos: [
                { name: "Classic Billing", image: "/clients/classic.png" },
                { name: "JGD", image: "/clients/jgd.png" },
            ],
            className: "col-span-6"
        },
        {
            type: "Helpers App",
            logos: [
                { name: "THYIM", image: "/clients/thyim.png" },
                { name: "Essy Lifes", image: "/clients/easy life.png" },
                { name: "Elfers Laudary", image: "/clients/elfers.png" },
            ],
            className: "col-span-6"

        },
        
        {
            type: "Custom Developments",
            logos: [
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
                { name: "Hathys", image: "/clients/hathys.png" },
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

            ],
            className: "col-span-12"

        },
        {
            type: "Own Products",
            logos: [
                { name: "Bees VR", image: "/clients/bees.png" },
                { name: "BeesCommerce", image: "/clients/commerce.png" },
                { name: "BeesAI", image: "/clients/ai.png" },
                // { name: "Bees Warehouse Management System", image: "/clients/wms.png" },
                // { name: "Bees Delivery Management System", image: "/clients/dms.png" },

            ],
            className: "col-span-12"

        },

    ];
    const partners = [
        {
            logos: [
                { name: "AWS", image: "/clients/aws.png" },
                { name: "Azure   ", image: "/clients/azure-cloud.png" },
                { name: "Stripe", image: "/clients/stripe.png" },
                { name: "Shiprocket", image: "/clients/rocket.png" },
                { name: "Razorpay", image: "/clients/razorpay-icon.webp" },
                { name: "Twiliio", image: "/clients/twiliio.png" },
                { name: "Firebase", image: "/clients/fire.png" },
                { name: "Vercel", image: "/clients/vercel.png" },
                { name: "Google Cloud", image: "/clients/google-cloud.png" },
            ],
            className: "col-span-12"
        },


    ];


    return (
        <div className="pt-28 px-2">
            <Head>
                <title>Our Works</title>
            </Head>
            {/* <Hero {...data}>
                <h5 className="text-xl font-semibold pb-3  max-md:pt-20">Our Services</h5>
                <h2 className="lg:text-5xl max-md:text-3xl font-bold pb-5 leading-tight">
                    Our Exceptional{" "}
                    <span className="text-primary">Software Development Services</span>
                </h2>

            </Hero> */}
            <h2 className="text-5xl font-bold text-center   ">
                Our <span className="text-primary">Works</span>
            </h2>

            <div className="max-w-6xl mx-auto">
                <ClientLogos clientGroups={clientGroups} />
            </div>
            <h2 className="text-5xl font-bold text-center   ">
                Our <span className="text-primary">Integrations</span>
            </h2>

            <div className="max-w-6xl mx-auto">
                <ClientLogos clientGroups={partners} />
            </div>
        </div>
    );
}

export default Services;
Services.getLayout = getLayout;
