import SubHero from '@/components/SubHero'
import React from 'react'
import Header from '../../components/Header'
import NewsletterAndFooter from '@/components/NewsletterAndFooter'

function page() {
  return (
    <div className="bg-white text-gray-800">
      <Header />
      <SubHero title={'About Us'} />

      {/* Company Introduction */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Who We Are</h2>
        <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto">
          At <strong>Inwood Furniture Collections</strong>, we craft timeless designs that blend
          comfort, craftsmanship, and creativity. From modern living spaces to classic interiors,
          our furniture brings warmth and style to every home.
        </p>
      </section>

      {/* Mission and Vision */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To provide elegant, high-quality furniture that enhances everyday living while maintaining
              sustainability and fine craftsmanship at the heart of what we do.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              We envision a world where design meets durability — where every piece of furniture tells a story
              of comfort, care, and creativity.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Quality Craftsmanship", desc: "Each piece is built with precision and passion to last a lifetime." },
              { title: "Sustainability", desc: "We source responsibly and minimize waste at every stage." },
              { title: "Innovation", desc: "Blending modern design with timeless functionality." },
              { title: "Customer Care", desc: "Your satisfaction is our inspiration and our priority." },
            ].map((v, i) => (
              <div key={i} className="p-6 border rounded-xl hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-3">{v.title}</h3>
                <p className="text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            Founded with a passion for craftsmanship, Inwood started as a small workshop focused on custom woodwork.
            Over the years, we’ve evolved into a leading name in quality furniture, known for our attention to detail
            and customer-first approach.
          </p>
        </div>
      </section>

      {/* Team Section */}
      {/* <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Meet Our Team</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-32 h-32 bg-gray-300 rounded-full mb-4"></div>
                <h3 className="font-semibold text-lg">Team Member {i}</h3>
                <p className="text-gray-500 text-sm">Designer / Craftsman</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <NewsletterAndFooter />
    </div>
  )
}

export default page
