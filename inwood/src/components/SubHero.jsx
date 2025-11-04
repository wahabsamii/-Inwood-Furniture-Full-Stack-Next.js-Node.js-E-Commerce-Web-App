import Link from 'next/link'
import React from 'react'

function SubHero({title}) {
  return (
    <div className='h-[400px] px-4 md:px-16 -mt-32 flex flex-col justify-end pb-4'style={{backgroundImage: `url(${'./toa-heftiba-FV3GConVSss-unsplash.jpg'})`, backgroundSize:'cover', backgroundRepeat:'no-repeat'}}>
        <h3 className='text-5xl font-bold'>{title}</h3>
        <p className='text my-2'><Link href={'/'}>Home</Link> / {title}</p>
    </div>
  )
}

export default SubHero