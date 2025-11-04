import Header from '@/components/Header'
import NewsletterAndFooter from '@/components/NewsletterAndFooter'
import PopularProducts from '@/components/PopularProducts'
import SubHero from '@/components/SubHero'
import React from 'react'

function Page() {
  return (
    <div>
      <Header />
        <SubHero title={'Products'}/>
        <PopularProducts />
      <NewsletterAndFooter />
    </div>
  )
}

export default Page