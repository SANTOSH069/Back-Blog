import { Button } from '@/components/ui/button'
import React from 'react'
import Link from 'next/link';

const HeroSec = () => {
  return (
    <div className='flex flex-col items-start pt-20 pb-20 px-6 max-w-4xl'>
        <div className='fade-in-up rounded-full border border-gray-300 bg-white px-4 py-2 flex items-center gap-2'>
            <span className='w-2 h-2 rounded-full bg-black'></span>
            <span className='text-sm font-medium text-gray-700'>All Essential Concepts</span>
        </div>

        {/* Main Heading */}
        <div className='fade-in-up-delay-1 mt-2'>
            <h1 className='text-6xl font-bold leading-tight text-black'>
                Learning<br />
                Backend Development
            </h1>
        </div>

        {/* Description */}
        <p className='fade-in-up-delay-2 mt-2 max-w-lg text-lg text-gray-600'>
            A comprehensive guide to mastering backend development from scratch.
        </p>

        {/* Author */}
        <div className='fade-in-up-delay-3 mt-6 text-black font-medium'>
            by <span className='text-gray-400 font-semibold'>G V Santosh</span>
        </div>

        {/* CTA Buttons */}
        <div className='fade-in-up-delay-4 flex gap-4 mt-8'>
            <Link href={`https://www.instagram.com/g_v_.s?igsh=a2U5bDl6Nm5tZ2Fp`}>
            <Button className='bg-black text-white hover:bg-gray-900 transition-colors duration-300 cursor-pointer'>
                @g_v_.s
            </Button>
            </Link>
            <Link href={`/blog`}>
            <Button variant='outline' className='border-black text-black hover:bg-gray-100 transition-colors duration-300 cursor-pointer'>
                Visit Blog <span className='ml-1 text-xl font-medium'>&rarr;</span>
            </Button>
            </Link>
        </div>
    </div>
  )
}

export default HeroSec