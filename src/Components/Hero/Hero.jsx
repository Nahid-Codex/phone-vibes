import React, { useState } from 'react';
import heroImg from "../../assets/banner.png"

const Hero = ({handelSearch}) => {
    const [searchTest, setSearchText] = useState('')
    return (
        <div>
            <img className='pt-12 w-full md:max-w-md mx-auto' src={heroImg} alt="hero Photo" />
            <div className='text-center space-y-4'>
                <h1 className='text-7xl text-gray-900 font-thin'>Browse, Search, View, Buy</h1>
                <p className='text-gray-500'>Best place to browse, search, view details and purchase of top flagship phones <br></br>
                    of the current time - FlagshipFaceOff</p>
                <form onSubmit={e=> {
                    handelSearch(e, searchTest);
                    setSearchText('')
                }} className='flex flex-col md:flex-row justify-center items-center mb-4 md:px-24'>
                    <input 
                    value={searchTest}
                    onChange={(e)=> setSearchText(e.target.value)}
                    type="text" className='bg-white border-gray-300 border shadow-md rounded h-12 px-4 w-2/3 mb-3 md:mb-0 md:mr-2 focus:outline-none focus:shadow-outline' name="" placeholder='Search Phone By Name' id="" />


                    <button type='submit' href="#_" className="relative inline-block text-lg group">
                        <span className="relative z-10 block px-5 py-3 overflow-hidden font-medium leading-tight text-gray-800 transition-colors duration-300 ease-out border-2 border-gray-900 rounded-lg group-hover:text-white">
                            <span className="absolute inset-0 w-full h-full px-5 py-3 rounded-lg bg-gray-50"></span>
                            <span className="absolute left-0 w-48 h-48 -ml-2 transition-all duration-300 origin-top-right -rotate-90 -translate-x-full translate-y-12 bg-gray-900 group-hover:-rotate-180 ease"></span>
                            <span className="relative cursor-pointer">Search</span>
                        </span>
                        <span className="absolute bottom-0 right-0 w-full h-12 -mb-1 -mr-1 transition-all duration-200 ease-linear bg-gray-900 rounded-lg group-hover:mb-0 group-hover:mr-0" data-rounded="rounded-lg"></span>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Hero;