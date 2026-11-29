import React from "react";

export default function Hero() {

  return (
    <main className="mt-10 mb-10 mx-auto max-w-screen-xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28 flex">
      <div className="sm:text-center lg:text-left lg:w-3/4">

        <p className="text-3xl font-extrabold tracking-tight leading-tight text-gray-900 sm:text-4xl md:text-5xl">
          Welcome to the 30th Anniversary International Conference on
        </p>

        <h2
          className="mt-8 text-4xl tracking-tight leading-10 font-extrabold text-gray-900 sm:text-5xl sm:leading-none md:text-6xl">
          Distributed Computer and Communication Networks:
          <br/>
          <span className="text-indigo-600">Control, Computation, Communications</span>
        </h2>
        <br className="hidden lg:block lg:mt-12"/>
        <p className="mt-3 text-lg font-bold sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-2xl lg:mx-0">
          <span className="text-gray-900">20-24 September 2027</span>
          <br/>
          <span className="text-gray-500">Moscow, Russia</span>
        </p>
      </div>

      {/* DCCN Logo */}
      <div className="hidden lg:block self-center shrink-0">
        <img src="/images/dccn2027-logo-30.png" alt="DCCN 2027 30th Anniversary logotype" className="w-72 h-auto"/>
      </div>
    </main>
  );
}
