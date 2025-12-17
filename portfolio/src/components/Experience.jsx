// import React from "react";

// const experiences = [
//   {
//     title: "Software Engineer Intern at Srinishtha Technologies",
//     description: "Actively contributed to developing and optimizing web applications, enhancing user experience, and collaborating with teams to deliver software solutions.",
//     // link: "https://github.com/yourusername/project1",
//     date: "May 2025 - Jul 2025",
//   },
//   {
//     title: "Intern - Infosys Springboard",
//     description: "Learned and applied foundational skills in programming, HTML/CSS, and JavaScript through hands-on projects and mentorship.",
//     // link: "https://colab.research.google.com/yourproject2",
//     date: "Oct 2024 - Dec 2024",
//   },
// ];

// export default function Experiences() {
//   return (
//     <div className="py-16 px-6 max-w-4xl mx-auto">
//       <h2 className="text-4xl font-bold text-center mb-16">My Experience</h2>
//       <div className="relative border-l-4 border-blue-200 pl-8">
//         {experiences.map((exp, index) => (
//           <div key={index} className="mb-12 relative group">
//             {/* Timeline dot */}
//             <span className="absolute left-[-14px] top-3 w-5 h-5 bg-blue-600 rounded-full border-4 border-white shadow-lg"></span>
            
//             {/* Date */}
//             <span className="absolute -left-28 top-3 text-sm text-gray-500 font-semibold">
//               {exp.date}
//             </span>

//             {/* Card */}
//             <div className="bg-white p-6 rounded-2xl shadow-lg transform transition duration-300 group-hover:scale-105 group-hover:shadow-blue-200">
//               <h3 className="text-xl font-bold mb-2">{exp.title}</h3>
//               <p className="text-gray-600 mb-4">{exp.description}</p>
//               <a
//                 href={exp.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
//               >
//                 Know More
//               </a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React from "react";
import { Briefcase } from "lucide-react";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Software Engineer Intern",
    company: "Srinishtha Technologies",
    description:
      "Contributed to developing and optimizing web applications, improving UX, and collaborating with cross-functional teams to deliver scalable software solutions.",
    date: "May 2025 – Jul 2025",
  },
  {
    title: "Intern",
    company: "Infosys Springboard",
    description:
      "Learned and applied foundational skills in programming, HTML/CSS, and JavaScript through hands-on projects and guided mentorship.",
    date: "Oct 2024 – Dec 2024",
  },
];

export default function Experiences() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-slate-50 to-white">
      <h2 className="text-4xl font-bold text-center mb-4">Experience</h2>
      <p className="text-center text-gray-500 mb-16">
        My professional and internship journey so far
      </p>

      <div className="relative max-w-5xl mx-auto">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 h-full w-0.5 bg-blue-200" />

        <div className="space-y-12 pl-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              {/* Timeline Icon */}
              <div className="absolute -left-14 top-6 bg-blue-600 text-white p-3 rounded-xl shadow-lg">
                <Briefcase size={20} />
              </div>

              {/* Experience Card */}
              <div className="bg-white rounded-2xl border shadow-lg p-6 hover:shadow-blue-200 transition">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                  <h3 className="text-xl font-semibold">
                    {exp.title} · <span className="text-blue-600">{exp.company}</span>
                  </h3>
                  <span className="text-sm text-gray-500 font-medium mt-2 sm:mt-0">
                    {exp.date}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
