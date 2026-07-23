import { stats } from "@/data/stats";

export default function Stats() {
  return (
    <section className="px-6 py-16 bg-blue-700">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat) => (
          <div key={stat.id}>
            <p className="text-3xl md:text-4xl font-bold text-white">
              {stat.value}
            </p>
            <p className="mt-2 text-blue-100 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}