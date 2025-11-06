"use client";

import Image from "next/image";

export default function AboutUs() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="w-full">
          <Image
            src="/images/abtus.png"
            alt="Spain Buses modern coach and minibus fleet in Spain"
            width={1600}
            height={900}
            quality={100}
            priority
            unoptimized={false}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
            className="rounded-lg shadow-lg object-cover w-full h-auto"
          />
        </div>

        <div>
          <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
            About Us
          </span>
          <p className="mt-4 text-gray-700">
            At <strong>Spain Buses</strong>, we’re committed to providing safe, comfortable and reliable group transport across <strong>Spain</strong>.
            From Madrid to Barcelona, Valencia to Seville, our modern fleet and professional team make travel simple for groups of every size.
          </p>

          <ul className="mt-6 space-y-3 list-disc list-inside text-gray-700">
            <li>
              <strong>Modern Fleet:</strong> Our coaches range from compact minibuses to 50-seat luxury coaches, all meticulously maintained and equipped for comfort.
            </li>
            <li>
              <strong>Qualified Drivers:</strong> Every <strong>Spain Buses</strong> driver is licensed, background-checked and trained to put safety first.
            </li>
            <li>
              <strong>Flexible Services:</strong> We provide transport for corporate events, school trips, airport transfers, private tours, and special occasions across Spain.
            </li>
            <li>
              <strong>Transparent Pricing:</strong> Upfront quotes with no hidden charges so you can plan with confidence.
            </li>
          </ul>

          <p className="mt-6 text-gray-700">
            Spain Buses is trusted by businesses, schools, and families for dependable coach hire and group travel across Spain’s cities and scenic regions.
          </p>
        </div>
      </div>
    </section>
  );
}
