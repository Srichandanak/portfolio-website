// import React from "react";

// const certificates = [
//   {
//     title: "Python for data science",
//     description: "The course focuses on data analysis, visualization, and machine learning using Python libraries such as Pandas, NumPy, Matplotlib, and Scikit-learn.",
//     link: "https://nptel.ac.in/noc/E_Certificate/NPTEL25CS60S34330656601210448",
//   },
//   {
//     title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
//     description: "The course focuses on understanding and implementing generative AI solutions using Oracle Cloud Infrastructure services.",
//     link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=59ED86FC037FCF5B73A5EFAA8CAA06D45E8F64C6AB4556B43225C557E8709379",
//   },
// ];

// export default function Certificates() {
//   return (
//     <div className="py-12 px-4">
//       <h2 className="text-3xl font-bold text-center mb-8">I have done the following online courses!</h2>
//       <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-6xl mx-auto">
//         {certificates.map((certificates, index) => (
//           <div key={index} className="bg-white rounded-2xl shadow-md p-6">
//             <h3 className="text-xl font-semibold mb-2">{certificates.title}</h3>
//             <p className="text-gray-600 mb-4">{certificates.description}</p>
//             <a
//               href={certificates.link}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg"
//             >
//               View Certificate
//             </a>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React from "react";
import { Award, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const certificates = [
  {
    title: "Python for Data Science",
    description:
      "Focused on data analysis, visualization, and machine learning using Pandas, NumPy, Matplotlib, and Scikit-learn.",
    link: "https://nptel.ac.in/noc/E_Certificate/NPTEL25CS60S34330656601210448",
    provider: "NPTEL",
  },
  {
    title: "OCI 2025 Certified Generative AI Professional",
    description:
      "Covers designing and implementing generative AI solutions using Oracle Cloud Infrastructure services.",
    link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=59ED86FC037FCF5B73A5EFAA8CAA06D45E8F64C6AB4556B43225C557E8709379",
    provider: "Oracle",
  },
];

export default function Certificates() {
  return (
    <section className="py-16 px-6 bg-gradient-to-b from-white to-slate-50">
      <h2 className="text-4xl font-bold text-center mb-4">Certificates</h2>
      <p className="text-center text-gray-500 mb-12">
        Online courses and professional certifications I have completed
      </p>

      <div className="grid gap-8 sm:grid-cols-2 max-w-5xl mx-auto">
        {certificates.map((cert, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-lg border p-6 flex flex-col justify-between"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-blue-100 text-blue-700">
                <Award size={24} />
              </div>
              <div>
                <span className="inline-block text-xs font-semibold mb-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                  {cert.provider}
                </span>
                <h3 className="text-xl font-semibold mb-2">{cert.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline"
              >
                View Certificate <ExternalLink size={16} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
