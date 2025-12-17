// import React from "react";

// const projects = [
//   {
//     title: "TherapEasy",
//     description: " In this web application, Users can have Role based access to their dashboards. ",
//     link: "https://github.com/Srichandanak/TherapEasy.git",
//   },
//   {
//     title: "Event Management",
//     description: "A small web application that allows users to create and manage events. Users can register for events, view event details, and manage their registrations.",
//     link: "hhttps://github.com/Srichandanak/EventManagement.git",
//   },
//   {
//     title: "Rice crop detection",
//     description: "Designed an ML model which can detect whether the rice crop is healthy or not from the given image. The model is trained on a dataset of rice crop images and can classify them into different categories based on their features.",
//     link: "https://colab.research.google.com/drive/1-PPwBTjo92lR6jINewzwpUczYfjxzZ0_?usp=sharing",
//   },
//   {
//     title: "Simple Movie Recommendation System",
//     description: " I have done a Simple movie recommendation System based on my learning about data pre processing and training using the sci-kit Learn library in python. The system uses a Random Forest Classifier model to predict age groups and then recommends Bollywood movies accordingly.",
//     link: "https://github.com/Srichandanak/My_Projects.git",
//   },
//   // {
//   //   title: "Tollywod News Agent",
//   //   description: "A simple project about tollywod news",
//   //   link: "https://colab.research.google.com/drive/1BIPYYxrGdSnxXPxMh_wpKZqHeco-y_il?usp=sharing",
//   // },
//   {
//     title: "RAG System",
//     description: "A RAG System to answer questions about uploaded documents",
//     link: "https://github.com/Srichandanak/RAGchatbot",
//   },
//   {
//     title: "Drug encyclopedia",
//     description: "production-style drug encyclopedia pipeline in three big layers: data engineering → retrieval backend → React/Tailwind UI.",
//     link: "https://colab.research.google.com/drive/1gcwNlbP6SbqqtsFrnpuWHfYMIYJ9fKz3?usp=sharing",
//   },
// ];

// export default function Projects() {
//   return (
//     <div className="py-12 px-4">
//       <h2 className="text-3xl font-bold text-center mb-8">My Projects</h2>
//       <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-6xl mx-auto">
//         {projects.map((project, index) => (
//           <div key={index} className="bg-white rounded-2xl shadow-md p-6">
//             <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
//             <p className="text-gray-600 mb-4">{project.description}</p>
//             <a
//               href={project.link}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg"
//             >
//               View Project
//             </a>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React from "react";
import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "TherapEasy",
    description: "Role-based dashboard web application for therapy management.",
    link: "https://github.com/Srichandanak/TherapEasy.git",
    tag: "Full Stack",
  },
  {
    title: "Event Management",
    description: "Create, manage, and register for events with ease.",
    link: "https://github.com/Srichandanak/EventManagement.git",
    tag: "Web App",
  },
  {
    title: "Rice Crop Detection",
    description: "ML model to classify rice crop health from images.",
    link: "https://colab.research.google.com/drive/1-PPwBTjo92lR6jINewzwpUczYfjxzZ0_?usp=sharing",
    tag: "Machine Learning",
  },
  {
    title: "Movie Recommendation System",
    description: "Random Forest based movie recommendation by age group.",
    link: "https://github.com/Srichandanak/My_Projects.git",
    tag: "Data Science",
  },
  {
    title: "Tollywood News Agent",
    description: "Automated news agent for Tollywood updates.",
    link: "https://colab.research.google.com/drive/1BIPYYxrGdSnxXPxMh_wpKZqHeco-y_il?usp=sharing",
    tag: "AI Agent",
  },
  {
    title: "RAG System",
    description: "Retrieval-Augmented Generation system for document Q&A.",
    link: "https://github.com/Srichandanak/RAGchatbot",
    tag: "GenAI",
  },
  {
    title: "Drug Encyclopedia",
    description: "End-to-end pipeline with data engineering, backend, and React UI.",
    link: "https://colab.research.google.com/drive/1gcwNlbP6SbqqtsFrnpuWHfYMIYJ9fKz3?usp=sharing",
    tag: "Production System",
  },
];

export default function Projects() {
  return (
    <section className="py-16 px-6 bg-gradient-to-b from-slate-50 to-white">
      <h2 className="text-4xl font-bold text-center mb-4">My Projects</h2>
      <p className="text-center text-gray-500 mb-12">
        A showcase of my work across web, AI, and data science
      </p>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between border"
          >
            <div>
              <span className="inline-block text-xs font-semibold mb-3 px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                {project.tag}
              </span>
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline"
              >
                View Project <ExternalLink size={16} />
              </a>
              {project.link.includes("github") && (
                <Github className="text-gray-500" size={20} />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
