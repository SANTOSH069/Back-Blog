"use client";

import { Button } from '@/components/ui/button'
import Link from 'next/link';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`text-black p-4 flex justify-between items-center sticky top-0 z-50 transition-all duration-300 ease-in-out border-b ${
      isScrolled 
        ? 'glass backdrop-blur-md bg-white/70 border-white/20 shadow-lg' 
        : 'bg-transparent border-gray-200/0'
    }`}>
        <Link href={`/`} >
        <div className='font-bold text-2xl'>
            Cyrx
        </div>
        </Link>
        <div className='flex space-x-1 justify-between items-center cursor-pointer transition-all ease-in-out '>
            <Link href={`/blog`}>
            <Button variant={`default`}>Blog</Button>
            </Link>
            <Button variant={`default`}>Newsletter</Button>
        </div>
    </div>
  )
}

export default Navbar