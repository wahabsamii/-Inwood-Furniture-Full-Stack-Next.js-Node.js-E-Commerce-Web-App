import React from 'react';
import Image from 'next/image';
import mainImage from '/public/main.jpg'; // ✅ Correct import for Next.js public assets
import Link from 'next/link';

function HomeHero() {
  return (
    <div className="h-[100vh] bg-cover bg-center flex items-center px-4 md:px-20 -mt-24" style={{ backgroundImage: `url('/slide1.jpg')`, borderRadius:'0 0px 20px 20px' }} // ✅ Use public path directly
    >
      <div className="text-[#006950] ">
        <h3 className='text-3xl md:text-5xl font-bold z-10 text-[#006950]'>
          Excluse Deals of<br/>
        Furnature Collections
        </h3>
        <p className='pt-6 text mb-4'>Explore different categories. Find the best deals.</p>
        <Link href={'/products'} className='bg-cyan-500 px-4 py-2 rounded-sm  text text-white'>
          Show Now
        </Link>
      </div>

      {/* Example Image (optional) */}
      <Image 
        src={mainImage} 
        alt="Main" 
        width={100} 
        height={100} 
        className="absolute bottom-10 right-10"
      />
    </div>
  );
}

export default HomeHero;
