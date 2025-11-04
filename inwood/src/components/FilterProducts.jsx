import { useCart } from '@/context/CartContext';
import React from 'react'

function FilterProducts({products}) {
  const { addToCart } = useCart();
  return (
    <div>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-4 px-0 md:px-16 py-10'>
                {
                    products.length > 0 ?  (
                        products.map((item, index) => (
                        <div key={index}
                  className={`bg-white border-[1px] border-gray-300 p-6 rounded-xl flex flex-col items-center justify-center transition-all hover:shadow-lg`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-48 h-48 object-contain mb-6"
                  />
                  <h3 className="font-semibold text-lg text-gray-800 text">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-sm text">
                    {item.desc || "High-quality furniture piece"}
                  </p>
                  <span className="font-bold text-gray-800 mt-2 text">
                    ${item.price}
                  </span>
                  <div>
                    <button
                      onClick={() => addToCart(item)}
                      className="mt-3 px-4 py-2 bg-gray-800 cursor-pointer text-white rounded-md hover:bg-gray-700 transition text"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
                    ))
                    ) : (<p>No Products Added</p>)
                }
        </div>
    </div>
  )
}

export default FilterProducts