import Image from "next/image";

export default function Home() {
  return (
    <>
      
      <div className="bg-black w-full h-auto flex flex-col justify-center items-center rounded-4xl">
        <div className="w-full bg-gray-600 flex flex-wrap justify-between items-center px-4 py-3 rounded-3xl fixed top-0 z-50">
          <img
            src="https://themehealer.com/php-template/crank-php/assets/images/resources/logo-1.png"
            className="h-10 w-20 md:h-20 md:w-40"
            alt="Logo"
          />
          <div className="hidden md:flex space-x-6 text-white text-2xl font-medium">
            <div className="text-red-500">Home</div>
            <div>About Us</div>
            <div>Pages</div>
            <div>Services</div>
            <div>Blogs</div>
            <div>Contact</div>
          </div>
          <div className="hidden md:flex space-x-4">
            <div className="h-10 w-10 rounded-full bg-amber-100 flex justify-center items-center text-black text-2xl font-extrabold">F</div>
            <div className="h-10 w-10 rounded-full bg-amber-100 flex justify-center items-center text-black text-2xl font-extrabold">I</div>
            <div className="h-10 w-10 rounded-full bg-amber-100 flex justify-center items-center text-black text-2xl font-extrabold">T</div>
            <div className="h-10 w-10 rounded-full bg-amber-100 flex justify-center items-center text-black text-2xl font-extrabold">X</div>
          </div>
        </div>

        
        <div className="flex flex-col md:flex-row items-center bg-black text-white px-6 md:px-16 pt-28 md:pt-40 pb-10 md:pb-20 w-full">
          <div className="md:w-1/2 space-y-6 text-center md:text-left">
            <h1 className="text-3xl md:text-6xl font-extrabold leading-snug">
              Where Quality Service Meets the Open Roads
            </h1>
            <p className="text-base md:text-2xl">
              Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes to maintenance care.
            </p>
            <button className="px-8 py-3 border border-red-600 rounded-3xl text-xl font-bold hover:bg-red-600 hover:text-white transition">
              Get Started
            </button>
          </div>

          <img
            className="w-full md:w-1/2 rounded-3xl mt-8 md:mt-0 md:ml-10"
            src="https://themehealer.com/php-template/crank-php/assets/images/resources/main-slider-img-2.jpg"
            alt="Car Service"
          />
        </div>
      </div>

      
      <div className="flex flex-wrap justify-center bg-white rounded-3xl border border-red-500 p-4 mt-[-50px] w-[90%] md:w-[80%] mx-auto">
        <div className="text-black text-4xl md:text-6xl font-extrabold m-4">600+</div>
        <div className="text-black text-4xl md:text-6xl font-extrabold m-4">2k+</div>
        <div className="text-black text-4xl md:text-6xl font-extrabold m-4">53+</div>
        <div className="text-black text-4xl md:text-6xl font-extrabold m-4">35k+</div>
      </div>

      
      <div className="bg-gray-100 md:h-auto md:w-full md:mt-20 rounded-4xl flex flex-col items-center py-10">
        <div className="text-xl md:text-2xl font-normal text-red-600">
          Latest Service
        </div>
        <div className="text-3xl md:text-5xl font-bold text-black text-center mt-3">
          Your Trusted Car Provider
        </div>
        <div className="text-3xl md:text-5xl font-bold text-black text-center">
          Keeping Your Vehicle
        </div>

        <div className="flex flex-wrap justify-center mt-10">
          <div className="w-[90%] md:w-[28%] bg-amber-200 border border-red-600 rounded-3xl m-4 p-6 flex flex-col items-center text-center hover:bg-black hover:text-white transition">
            <div className="h-20 w-20 bg-amber-500 rounded-full mb-4"></div>
            <h2 className="text-2xl font-medium">Transformation Advising</h2>
            <p className="mt-2 text-base md:text-lg">
              Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes to major repairs.
            </p>
          </div>

          <div className="w-[90%] md:w-[28%] bg-amber-200 border border-red-600 rounded-3xl m-4 p-6 flex flex-col items-center text-center hover:bg-black hover:text-white transition">
            <div className="h-20 w-20 bg-amber-500 rounded-full mb-4"></div>
            <h2 className="text-2xl font-medium">Easy Drive Maintenance</h2>
            <p className="mt-2 text-base md:text-lg">
              Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes to major repairs.
            </p>
          </div>

          <div className="w-[90%] md:w-[28%] bg-amber-200 border border-red-600 rounded-3xl m-4 p-6 flex flex-col items-center text-center hover:bg-black hover:text-white transition">
            <div className="h-20 w-20 bg-amber-500 rounded-full mb-4"></div>
            <h2 className="text-2xl font-medium">Elite Auto Services</h2>
            <p className="mt-2 text-base md:text-lg">
              Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes to major repairs.
            </p>
          </div>
        </div>
      </div>

      
      <div className="flex flex-col md:flex-row bg-amber-100 p-6 md:p-16 rounded-3xl mt-10 w-full">
        <div className="md:w-1/2">
          <h3 className="text-red-600 text-xl md:text-2xl">About us</h3>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-4">
            Fast and Reliable Car Care — Your Car, Our Priority
          </h2>
          <p className="mt-4 text-lg md:text-2xl">
            Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes and checkups to expert repair and care.
          </p>
          <ul className="list-disc list-inside mt-4 space-y-2 text-lg md:text-2xl">
            <li>Fast and Reliable Car Care — Your Car, Our Priority</li>
            <li>Free with Our Services — Care for Your Car</li>
            <li>Top-notch Care for Your Vehicle</li>
            <li>Expert Service for a Stress-Free Drive</li>
            <li>Your Trusted Car Service Provider</li>
          </ul>
        </div>

        <img
          className="w-full md:w-1/2 rounded-3xl mt-6 md:mt-0 md:ml-10"
          src="https://themehealer.com/php-template/crank-php/assets/images/resources/main-slider-img-2.jpg"
          
        />
      </div>
    </>
  );
}
