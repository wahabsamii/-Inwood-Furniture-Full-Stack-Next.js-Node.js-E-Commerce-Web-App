import CategoryExplore from '@/components/CategoryExplore'
import Header from '@/components/Header'
import NewsletterAndFooter from '@/components/NewsletterAndFooter'
import SubHero from '@/components/SubHero'
import React from 'react'

function page() {
  return (
    <div>
      <Header />
        <SubHero title={'Categories'}/>
        <CategoryExplore />
        <NewsletterAndFooter />
    </div>
  )
}

export default page 