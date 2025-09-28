'use client';
import * as React from 'react';
import kanchiKamakotiPeetam from '../../assets/images/main_image.png';

interface ImageSectionProps {
  className?: string;
}

const ImageSection: React.FC<ImageSectionProps> = ({ className = '' }) => {
  return (
    <section
      className={`flex flex-col items-center px-2 sm:px-3 md:px-3 lg:px-4 py-1 sm:py-1.5 md:py-2 lg:py-10 w-full ${className}`}
    >
      <img
        src={kanchiKamakotiPeetam}
        alt="Shri Kanchi Kamakoti Peetam"
        className="object-contain max-w-full aspect-[0.71] w-[160px] sm:w-[200px] md:w-[230px] lg:w-[320px] max-h-[220px] sm:max-h-[280px] md:max-h-[320px] lg:max-h-none"
      />
      <div className="mt-1 sm:mt-1.5 md:mt-2 lg:mt-5 text-center lg:text-start w-full">
        <h2 className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-red-900 leading-tight">
          Shri Chandramoulishwaraya Nama
        </h2>
        <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-semibold text-red-700 leading-tight">
          Shri Kanchi Kamakoti Peetam
        </h1>
      </div>
    </section>
  );
};

export default ImageSection;
