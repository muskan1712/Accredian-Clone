export default function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
      <p className="text-gray-700 text-sm leading-relaxed">
        "{testimonial.quote}"
      </p>
      <div className="mt-6">
        <p className="font-semibold text-gray-900">{testimonial.name}</p>
        <p className="text-sm text-gray-500">{testimonial.role}</p>
      </div>
    </div>
  );
}