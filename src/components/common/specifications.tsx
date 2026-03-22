import Image from 'next/image';
import React, { useState, useEffect } from 'react';

function Specifications({ specification }: any) {
  const [selectedContent, setSelectedContent] = useState<string | null>(null);
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (selectedContent) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedContent]);

  const handleReadMore = (desc: string, title: string, image: any) => {
    setSelectedContent(desc);
    setSelectedTitle(title)
    setSelectedImage(image)
  };

  const handleClose = () => {
    setSelectedContent(null);
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  return (
    <div className="flex flex-wrap gap-14 justify-center max-w-[1350px] mx-auto items-start py-16">
      {specification?.map((v: any, i: any) => (
        <div key={i} className="w-72 shadow-lg px-3 py-2 rounded-lg">
          <Image
            src={'/assets/images/' + v.image}
            alt={v.title}
            className={`${v.classprop} h-52`}
            height={200}
            width={240}
          />
          <h3 className="font-bold text-xl pt-6 pb-4 h-24">{v.title}</h3>
          <p className="line-clamp-3 text-gray-700">
            {v.desc}
          </p>
          {v.desc.length > 0 && (
            <button
              onClick={() => handleReadMore(v.desc, v.title, v.image)}
              className="text-blue-500 underline mt-2 z-10 relative"
            >
              read more...
            </button>
          )}
        </div>
      ))}

      {selectedContent && (
        <div
          onClick={handleOverlayClick}
          className="modal-overlay fixed inset-0  bg-gray-900 bg-opacity-50 flex justify-center items-center z-20"
        >
          <div className="modal-content relative bg-white  rounded-lg max-w-lg w-full shadow-xl shadow-emerald-100">
            <button
              onClick={handleClose}
              className="text-white bg-red-500  rounded-full h-7 w-7 hover:text-gray-800 absolute top-3 right-3 z-30"
            >
              &#x2715;
            </button>
            <div className="mt-4 border border-emerald-100 pt-10">
              <Image
                src={'/assets/images/' + selectedImage}
                alt={`${selectedTitle}`}
                className={`h-52 w-full`}
                height={200}
                width={240}
              />
              <div className=" p-3">
                <h3 className="font-bold text-xl pt-6 pb-4">{selectedTitle}</h3>
                <p className='text-justify'>{selectedContent}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Specifications;
