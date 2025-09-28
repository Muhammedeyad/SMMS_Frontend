import React from 'react';
import { Outlet } from 'react-router-dom';
import ImageSection from '../components/sidebar/ImageSection';
import loginTitleImg from '../assets/images/login_title_img.png';

const AuthLayout: React.FC = () => {
  return (
    <div className="flex flex-col justify-center lg:flex-row w-screen h-screen bg-orange-100 overflow-x-hidden overflow-y-auto md:overflow-y-auto lg:overflow-hidden gap-4 sm:gap-6 md:gap-8 lg:gap-10">
      {/* Left Section - Kanchi Kamakoti Peetam */}
      <div className="w-full lg:w-1/2 flex justify-center lg:justify-center items-start lg:items-center px-2 lg:px-3 xl:px-4 py-1 sm:py-2 md:py-3 lg:py-4 min-h-[40vh] md:min-h-[45vh] lg:min-h-screen">
        <div className="flex flex-col items-center max-w-full mt-1 sm:mt-2 md:mt-3 lg:mt-0">
          <ImageSection />
        </div>
      </div>

      {/* Right Section - Content Area */}
      <div className="w-full lg:w-1/2 flex justify-center items-start lg:items-center px-3 sm:px-4 md:px-5 lg:px-6 py-1 sm:py-2 md:py-3 lg:py-6">
        <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl bg-white rounded-xl p-3 sm:p-4 md:p-5 lg:px-8 shadow-md min-h-fit">
          {/* Welcome Header - Centered */}
          <header className="flex flex-col justify-center items-center p-2 sm:p-2.5 md:p-3 w-full mb-2 sm:mb-3 md:mb-4">
            <div className="flex flex-col items-center text-center">
              <div className="flex gap-1.5 sm:gap-2 justify-center items-center text-xl sm:text-2xl md:text-3xl font-medium text-stone-950">
                <img
                  src={loginTitleImg}
                  alt="Welcome icon"
                  className="object-contain shrink-0 aspect-square w-[22px] sm:w-[26px] md:w-[34px]"
                />
                <h1>Welcome</h1>
              </div>
              <p className="text-xs sm:text-sm md:text-base text-slate-600 mt-0.5 sm:mt-1 md:mt-1.5 text-center px-2">
                Log in to Account with your credentials
              </p>
            </div>
          </header>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
