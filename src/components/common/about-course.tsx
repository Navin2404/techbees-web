import React, { Children } from 'react';

function AboutCourse({title, whatis, why, children}:any) {
  return (
    <div className="pt-12">
        <div>
          <h2 className="text-2xl font-bold">
            What is {title}?
          </h2>
          <p className="pt-3">
            {whatis}
          </p>
        </div>
        <div>
        <h2 className="text-2xl font-bold pt-5">Why {title}?</h2>
          <p className="pt-3">
            {why}
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold pt-5">Prerequisites :</h2>
          {children}
        </div>
      </div>
  )
}

export default AboutCourse