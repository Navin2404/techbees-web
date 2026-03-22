import React, { Children } from "react";
import { Tab } from "@headlessui/react";
import { Fragment } from "react";

function CourseDetails({ frontend, backend }: any) {
  return (
    <div
      data-aos="fade-up"
      data-aos-offset="100"
      data-aos-delay="50"
      data-aos-duration="1000"
      data-aos-mirror="true"
      data-aos-once="false"
      className="flex flex-col gap-4"
    >
      <Tab.Group>
        <Tab.List
          className={
            "flex gap-4 justify-center bg-slate-200 max-w-xl sm:px-10 rounded-xl mx-auto"
          }
        >
          <Tab as={Fragment}>
            {({ selected }) => (
              <button
                className={
                  selected
                    ? "p-2 sm:px-12 text-2xl rounded-2xl bg-primary  text-white shadow-md"
                    : "p-2 sm:px-12 text-2xl rounded-2xl  text-black"
                }
              >
                Front-End
              </button>
            )}
          </Tab>
          <Tab as={Fragment}>
            {({ selected }) => (
              <button
                className={
                  selected
                    ? "p-2 sm:px-12 text-2xl bg-primary rounded-2xl text-white shadow-md"
                    : "p-2 sm:px-12 text-2xl rounded-2xl  text-black"
                }
              >
                Back-End
              </button>
            )}
          </Tab>
        </Tab.List>
        <Tab.Panels className="mt-2 bg-slate-100 flex w-full max-w-lg mx-auto p-5 sm:px-32 rounded-xl text-lg">
          <Tab.Panel>
            <ul>
              {frontend?.map((v: any, i: any) => (
                <div key={i + "fe"}>
                  <li className="py-2">
                    {v.p}
                  </li>
                </div>
              ))}
            </ul>
          </Tab.Panel>
          <Tab.Panel>
          <ul>
              {backend?.map((v: any, i: any) => (
                <div key={i + "fe"}>
                  <li className="py-2">
                    {v.p}
                  </li>
                </div>
              ))}
            </ul>
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
}

export default CourseDetails;
