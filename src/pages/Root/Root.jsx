import React from 'react';
import Navbar from '../../Components/Navbar/Navbar';
import Footer from '../../Components/Footer/Footer';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <>
        <Navbar></Navbar>
        <div className='min-h-[calc(100vh-288px)]'>
            <div className='max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16'>
                <Outlet></Outlet>
            </div>
        </div>
        <Footer></Footer>
        </>
    );
};

export default Root;