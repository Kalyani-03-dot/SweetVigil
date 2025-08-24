import React, { useState } from 'react';
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const Home = () => {
  const [sugarLevel, setSugarLevel] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [insulinUnits, setInsulinUnits] = useState('');

  const handleCheckLevel = () => {
    if (!sugarLevel) {
      setSuggestion('Please enter a sugar level.');
      setInsulinUnits('');
      return;
    }
    
    const level = parseFloat(sugarLevel);
    if (level < 70) {
      setSuggestion('Low sugar level! Consider consuming glucose or juice.');
      setInsulinUnits('No insulin required. Monitor your sugar level.');
    } else if (level < 140) {
      setSuggestion('Normal sugar level. Maintain your routine.');
      setInsulinUnits('No additional insulin needed.');
    } else if (level <= 200) {
      setSuggestion('High sugar level! Consider adjusting your insulin dose.');
      setInsulinUnits('Take 2-4 units of insulin (consult a doctor).');
    } else {
      setSuggestion('Very high sugar level! Immediate medical attention may be required.');
      setInsulinUnits('Take 4-6 units of insulin. Consult a doctor immediately.');
    }
  };

  return (
    <div className="flex flex-col items-center text-center min-h-screen p-5 bg-gradient-to-r from-purple-100 to-purple-200 font-sans">
      
      {/* Welcome Section */}
      <div className ="bg-purple-200 px-10  py-10 flex rounded-2xl  ">
        <div className="w-100 max-w-[1080px] h-3 flex-row justify-between items-center mx-auto ">
          <h1 className="text-6xl font-bold text-[rgb(130,45,127)] mb-3">Welcome to Sweetvigil</h1>
          <div className="w-6 h-1 bg-[rgb(130,45,127)] mb-4"></div>
          <p className="text-[18px] text-gray-900 opacity-80 leading-7">
            We make diabetes management smarter with AI-driven glucose monitoring and health insights.
          </p>
          <button className="bg-[rgb(130,45,127)] text-white py-[14px] px-[18px] rounded-md font-semibold hover:bg-[rgb(186,95,181)] transition-all duration-200 mt-4">
            Sign Up Now
          </button>
        </div>

        {/* Right Section with Image */}
        <div className="relative w-80">
        <img
          className="w-full h-auto right-50 rounded-lg shadow-md mix-blend-multiply opacity-90"
          src="/favicon.png"
          alt="Sweetvigil"
        />
      </div>

      </div>
      {/* Quick Sugar Level Check */}
      <section className="container mx-auto py-10 px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-[rgb(130,45,127)]">Quick Sugar Level Check</h2>
          <p className="mt-2 text-gray-700">Enter your blood sugar level to get quick suggestions.</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border border-purple-300 max-w-lg mx-auto flex flex-col items-center">
          <input
            type="number"
            placeholder="Enter sugar level"
            value={sugarLevel}
            onChange={(e) => setSugarLevel(e.target.value)}
            className="w-full p-3 border border-[rgb(130,45,127)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[rgb(130,45,127)] mb-4"
          />
          <button
            onClick={handleCheckLevel}
            className="w-full bg-[rgb(130,45,127)] text-white p-3 rounded-lg hover:bg-[rgb(130,45,127)] transition"
          >
            Check
          </button>
          {suggestion && <p className="mt-4 text-[rgb(130,45,127)] font-semibold">{suggestion}</p>}
          {insulinUnits && <p className="mt-2 text-[rgb(130,45,127)] font-medium">{insulinUnits}</p>}
        </div>
      </section>

      {/* Carousel Section */}
      <Carousel 
        autoPlay 
        infiniteLoop 
        showThumbs={false} 
        showStatus={false} 
        showArrows={true} 
        className="w-full max-w-4xl mx-auto relative "
      >
        <div className="flex flex-col md:flex-row items-center  p-6 rounded-lg shadow-lg">
          <div className="md:w-1/2 p-4 text-left">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">What is Sweetvigil?</h2>
            <p className="text-lg text-gray-600">
              AI-powered diabetes management platform for tracking glucose levels and food intake.
            </p>
          </div>
          <img className="w-full md:w-1/2 h-auto rounded-md" src="/Sweetvigil_img1.png" alt="Sweetvigil Overview" />
        </div>

        <div className="flex flex-col md:flex-row items-center p-6 rounded-lg ">
          <div className="md:w-1/2 p-4 text-left">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Food Recognition AI</h2>
            <p className="text-lg text-gray-600">
              Automatically track nutrition by recognizing food from images.
            </p>
          </div>
          <img className="w-full md:w-1/2 h-auto rounded-md" src="/food_img2.png" alt="Food Recognition" />
        </div>

        <div className="flex flex-col md:flex-row items-center p-6 rounded-lg shadow-lg">
          <div className="md:w-1/2 p-4 text-left">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Blood Glucose Prediction</h2>
            <p className="text-lg text-gray-600">
              Predict glucose levels in advance to avoid emergencies.
            </p>
          </div>
          <img className="w-full md:w-1/2 h-auto rounded-md" src="/AI_based_img3.png" alt="Blood Glucose Prediction" />
        </div>
      </Carousel>
      


<br />
    <div>
      <p className="flex justify-center text-3xl font-bold py-20 ">Software Integration </p>

      <div className='flex p-10 rounded-4xl gap-7 bg-amber-50 px-10 py-5'> 
        <img  className=" size-15 "src="/SoftwareIntegration1.png" alt="image1" />
          <p className='font-bold justify-center px-'>Apple Health</p>
          <img   className=" size-15 "src="/imageSI2.png" alt="imageSI2" />
      </div>
      <br />
      <div className='flex p-10 rounded-4xl gap-7 bg-amber-50 px-10 py-5'> 
        <img  className=" size-15 "src="/SoftwareIntegration1.png" alt="image1" />
          <p className='font-bold justify-center px-'>Apple Health</p>
          <img   className=" size-15 "src="/imageSI2.png" alt="imageSI2" />
      </div>

<br />
<div className='flex p-10 rounded-4xl gap-7 bg-amber-50 px-10 py-5'> 
        <img  className=" size-15 "src="/voice_icon.png" alt="image1" />
          <p className='font-bold justify-center px-'>Voice recognition</p>
          <img   className=" size-15 "src="/imageSI2.png" alt="imageSI2" />
      </div>
    </div>


    <div>
      <p className="flex justify-center text-3xl font-bold py-20 ">Hardware Integration </p>

      <div className='flex p-10 rounded-4xl gap-7 bg-amber-50 px-10 py-5'> 
        <img  className=" size-15 "src="/SoftwareIntegration1.png" alt="image1" />
          <p className='font-bold justify-center px-'>Accu-Chek Instant</p>
          <img   className=" size-15 "src="/imageSI2.png" alt="imageSI2" />
      </div>
      <br />
      <div className='flex p-10 rounded-4xl gap-7 bg-amber-50 px-10 py-5'> 
        <img  className=" size-15 "src="/SoftwareIntegration1.png" alt="image1" />
          <p className='font-bold justify-center px-'>Dcont® NEMERE</p>
          <img   className=" size-15 "src="/imageSI2.png" alt="imageSI2" />
      </div>


    </div>
      <br />
      {/* Blue Balloon Challenge */}
      <section className="bg-blue-900 h-full w-full ">
        <h2 className="text-5xl p-5 font-bold text-white">Blue Balloon Challenge</h2>
        <p className="text-lg text-white opacity-90 mt-2">
          Join the movement to spread awareness about diabetes.
        </p>
        <p>https://www.medtronicdiabetes.com/blue-balloon-challenge</p>
        <video className="w-50 mt-5 rounded " controls>
          <source src="/blueBalloon.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </section>
       
       <br />

       <div>
           <h1 className='text-3xl font-bold p-3.5'>Blog Posts </h1>
            <div className='flex gap-4'>
            <div className='bg-white p-5 rounded-2xl w-60'>
                  <img className=" size-50"src="/blog1.png" alt="blog1" />
                  <p className='text-black font-bold'>Why are the Glycemic Index and Glycemic Load important for Diabetics?</p>
                  <button className=' text-white py-2  bg-purple-700 rounded-2xl  p-2 shadow-2xl'> READ MORE </button>
              </div>

                <br />
              <div className='bg-white p-5 rounded-2xl w-60'>
                  <img className=" size-50"src="/blog1.png" alt="blog1" />
                  <p className='text-black font-bold'>Why are the Glycemic Index and Glycemic Load important for Diabetics?</p>
                  <button className=' text-white py-2  bg-purple-700 rounded-2xl  p-2 shadow-2xl'> READ MORE </button>
              </div>

                <br />
              <div className='bg-white p-5 rounded-2xl w-60'>
                  <img className=" size-50"src="/blog1.png" alt="blog1" />
                  <p className='text-black font-bold'>Why are the Glycemic Index and Glycemic Load important for Diabetics?</p>
                  <button className=' text-white py-2  bg-purple-700 rounded-2xl  p-2 shadow-2xl'> READ MORE </button>
              </div>
            </div>
          

       </div>
    </div>
    
  );
};

export default Home; 