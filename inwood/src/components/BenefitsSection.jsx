"use client";
import { FaHandshake, FaBoxOpen, FaHeadset } from "react-icons/fa";

export default function BenefitsSection() {
  const benefits = [
    {
      icon: <FaHandshake className="text-4xl text-teal-700" />,
      title: "Payment Method",
      desc: "We offer flexible payment options, to make easier.",
      bg: "bg-purple-100",
    },
    {
      icon: <FaBoxOpen className="text-4xl text-teal-700" />,
      title: "Return policy",
      desc: "You can return a product within 30 days.",
      bg: "bg-yellow-100",
    },
    {
      icon: <FaHeadset className="text-4xl text-teal-700" />,
      title: "Customer Support",
      desc: "Our customer support is 24/7.",
      bg: "bg-green-100",
    },
  ];

  return (
    <section className="bg-blue-50 py-16">
      <div className="max-w-6xl mx-auto text-center px-4">
        <h2 className="text-3xl font-bold text-teal-900 mb-12">
          Benefits for your expediency
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {benefits.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div
                className={`${item.bg} p-5 rounded-2xl mb-4 flex items-center justify-center`}
              >
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-teal-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 max-w-xs text">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
