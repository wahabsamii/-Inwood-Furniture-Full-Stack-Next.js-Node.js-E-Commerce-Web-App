"use client";
import { BACKEND } from '@/app/config';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const categories = [
  { name: 'Bedroom', imgSrc: '/1.webp' },
  { name: 'Dining Room', imgSrc: '/2.avif' },
  { name: 'Meeting Room', imgSrc: '/3.jpg' },
  { name: 'Workspace', imgSrc: '/4.jpg' },
  { name: 'Living Room', imgSrc: '/5.jpg' },
  { name: 'Kitchen', imgSrc: '/6.webp' },
  { name: 'Living Space', imgSrc: '/livingspace.jpg' },
];

export default function CategoryExplore() {

  const [categories, setCategories] = useState([]);

  const fetch = async() => {
    try {
      const res = await axios.get(`${BACKEND}/api/category/all`);
      setCategories(res.data.categories);
    } catch (error) {
      toast.error(error)
    }
  }

  useEffect(() => {
    fetch();
  }, [])
  return (
    <section className="py-12 px-4 md:px-16 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-8 text-center">Explore by Category</h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Left sidebar */}
        <aside className="hidden md:block md:w-1/4">
        
          <ul className="space-y-11 flex flex-col mt-8 text-green-700">
            {categories.map((cat) => (
              <Link href={`/category/${cat.name}`} key={cat.name} className="cursor-pointer text hover:text-green-900">
                {cat.name}
              </Link>
            ))}
          </ul>
          <div className="mt-16">
            <Link href={'categories'} className="mt-16 text w-full px-6 py-2 bg-green-700 text-white rounded hover:bg-green-800">
            All Categories →
          </Link>
          </div>
        </aside>

        {/* Right grid */}
        <div className="w-full md:w-3/4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {categories.map((cat, idx) => (
            <div key={cat.name} style={{backgroundImage:`url(${cat.image})`, backgroundSize: 'cover'}} className="relative group flex justify-center items-center flex-col w-full h-[200px] overflow-hidden rounded-lg">
             
             <div className="md:opacity-0 group-hover:opacity-100 bg-[rgba(0,0,0,0.5)] transition-opacity duration-100 ease-in-out w-full h-full flex justify-center items-center flex-col">
                
                  <h3 className="text-2xl font-semibold text-white">{cat.name}</h3>
                <Link href={`/category/${cat.name}`} className="mt-2 text px-4 py-1 bg-white text-green-900 rounded hover:bg-green-50 transition">
                  Explore
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
