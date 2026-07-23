export default function Footer() {
  const columns = [
    {
      title: "Company",
      links: ["About Us", "Careers", "Blog", "Contact"],
    },
    {
      title: "Programs",
      links: [
        "Product Management",
        "Data Science & AI",
        "Digital Marketing",
        "Business Analytics",
      ],
    },
    {
      title: "Resources",
      links: ["FAQs", "Success Stories", "Corporate Training", "Partners"],
    },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 px-6 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand column */}
        <div>
          <p className="text-xl font-bold text-white">Accredian</p>
          <p className="mt-4 text-sm text-gray-400">
            Empowering organizations with future-ready learning programs.
          </p>
        </div>

        {/* Link columns */}
        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-white font-semibold mb-4">{column.title}</p>
            <ul className="space-y-2">
              {column.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm hover:text-white transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-gray-800 text-sm text-gray-500 text-center">
        © {new Date().getFullYear()} Accredian. All rights reserved.
      </div>
    </footer>
  );
}