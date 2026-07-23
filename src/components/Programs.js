import ProgramCard from "@/components/ProgramCard";
import { programs } from "@/data/programs";

export default function Programs() {
  return (
    <section id="programs" className="px-6 py-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Programs
          </h2>
          <p className="mt-4 text-gray-600">
            Industry-aligned courses designed to accelerate your team's
            growth.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </div>
    </section>
  );
}