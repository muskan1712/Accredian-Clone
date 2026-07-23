export default function ProgramCard({ program }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
      <span className="inline-block bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
        {program.tag}
      </span>
      <h3 className="mt-4 text-xl font-semibold text-gray-900">
        {program.title}
      </h3>
      <p className="mt-2 text-gray-600 text-sm">{program.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-gray-500">{program.duration}</span>
        <a
          href="#contact"
          className="text-blue-700 text-sm font-medium hover:underline"
        >
          Learn More →
        </a>
      </div>
    </div>
  );
}