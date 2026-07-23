import Image from "next/image";
export default function Hero() {
  return (
    <section
      id="home"
      className="bg-blue-50 px-6 py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Left: text content */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
            Upskill Your Workforce with{" "}
            <span className="text-blue-700">Industry-Ready Programs</span>
          </h1>
          <p className="mt-6 text-gray-600 text-lg max-w-xl mx-auto md:mx-0">
            Partner with us to design custom learning journeys that keep your
            teams ahead in a fast-changing world.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#contact"
              className="bg-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-800 transition"
            >
              Talk to Us
            </a>
            <a
              href="#programs"
              className="border border-blue-700 text-blue-700 px-6 py-3 rounded-lg font-medium hover:bg-blue-100 transition"
            >
              Explore Programs
            </a>
          </div>
        </div>

        {/* Right: image placeholder */}
      {/* Right: hero image */}
      <div className="flex-1 flex justify-center">
        <Image
          src="/image.png"
          alt="Corporate professionals using Accredian enterprise programs"
          width={500}
          height={500}
          className="w-full max-w-md h-auto"
          priority
        />
      </div>
      </div>
    </section>
  );
}