"use client";

import { BACKEND } from '@/app/config';
import FilterProducts from '@/components/FilterProducts';
import Header from '@/components/Header';
import NewsletterAndFooter from '@/components/NewsletterAndFooter';
import SubHero from '@/components/SubHero';
import axios from 'axios';
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

function NewCategory() {
    const {catName} = useParams();
    console.log("Here cat name", catName);
    const [category, setCategory] = useState([]);
    const [product, setProduct] = useState([]);
    // const [filterProduct, setFilterProduct] = useState([]);
    console.log(category);
    console.log(product);
    
    //categor
    const getProduct = async() => {
      try {
        const res = await axios.get(`${BACKEND}/api/category/${catName}`)
        setCategory(res.data.category)
      } catch (error) {
        alert(error)
      }
    }

    const fetchProduct = async() => {
      try {
        const response = await axios.get(`${BACKEND}/api/product/all`);
        setProduct(response.data.products);
      } catch (error) {
        alert(error)
      }
    }
    
    useEffect(() => {
      getProduct();
      fetchProduct()
    }, []);

    const filterProducts = product.filter((item, index, array) => item.category === category._id);
    console.log(filterProducts.length)
  return (
    <div>
      <Header />
      <SubHero title={category.name}/>
      <FilterProducts products={filterProducts}/>
      <NewsletterAndFooter />
    </div>
  )
}

export default NewCategory