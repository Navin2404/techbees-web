import Image from "next/image";
import React from "react";

interface ScrollProps {
  firstRow?: { image: string; name: string }[];
  secondRow?: { image: string; name: string }[];
  className?: string;
}

const InfinityScroll: React.FC<ScrollProps> = ({ firstRow = [], secondRow = [], className = "" }) => {
  return (
    <div className="bg-white overflow-hidden max-w-6xl mx-auto">
      {/* First Row */}
      <div className="relative group">
        <div className="flex whitespace-nowrap animate-scroll group-hover:animate-paused">
          {firstRow.concat(firstRow).map((logo, index) => (
            <div key={index} className="flex-shrink-0 mx-5">
              <Image
                src={logo.image}
                alt={logo.name}
                className={`h-32 w-32 object-contain shadow-lg p-2 rounded-lg border ${className}`}
                width={100}
                height={100}
                quality={100}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Second Row */}
      <div className="relative group">
        <div className="flex whitespace-nowrap animate-scroll-reverse group-hover:animate-paused">
          {secondRow.concat(secondRow).map((logo, index) => (
            <div key={index} className="flex-shrink-0 mx-5">
              <Image
                src={logo.image}
                alt={logo.name}
                className={`h-32 w-32 object-contain shadow-lg p-2 rounded-lg border ${className}`} width={100}
                height={100}
                quality={100}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Styling */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        @keyframes scroll-reverse {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-scroll {
          animation: scroll 20s linear infinite;
        }

        .animate-scroll-reverse {
          animation: scroll-reverse 20s linear infinite;
        }

        .group-hover\:animate-paused:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default InfinityScroll;
