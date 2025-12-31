import React from 'react'
import Image from 'next/image';
import BackDrop from '@/public/BackDrop.jpg';
const Blog = () => {
  return (

    <div className='mt-6 max-w-4xl px-6 min-h-screen '>
        <Image src={BackDrop} alt="Background" className="w-full h-auto rounded-lg shadow-lg" />
        Learning Backend Concepts
    </div>
    
  )
}

export default Blog