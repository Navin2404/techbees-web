import React from "react";
import Image from "next/image";

const ClientLogos = ({ clientGroups }: any) => {
    return (
        <section className="py-10 grid-cols-12 grid ">
            {clientGroups.map((group: any, groupIndex: any) => (
                <div key={groupIndex} className={`${group?.className} py-10`}>
                    <h3
                        className="text-2xl font-bold mb-2"
                    >
                        {group.type}
                    </h3>
                    {group.type && <div className="h-0.5 w-16 bg-primary mb-6"></div>
                    }
                    <div className="flex flex-wrap items-center gap-5">
                        {group.logos.map((logo: any, logoIndex: any) => (
                            <div
                                key={logoIndex}
                                className="relative group shadow-lg p-2 rounded-lg w-52 hover:shadow-2xl"
                            >
                                <Image
                                    src={logo.image}
                                    alt={logo.name}
                                    width={300}
                                    height={300}
                                    quality={100}
                                    className="h-32 w-52 object-contain"
                                />
                                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-80 text-white text-sm py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 !w-fit">
                                    {logo.name}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </section>
    );
};

export default ClientLogos;
