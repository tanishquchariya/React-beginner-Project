import React from 'react'

// Store all project details in an array
const projects = [
  {
    id: 1,
    title: "Job Portal Application",
    image: "/images/job-portal.jpg",
    technology: "MERN",
    category: "Full Stack",
    description:
      "A job portal with job searching, applications and recruiter dashboards.",
  },
  {
    id: 2,
    title: "Employee Management System",
    image: "/images/employee-management.jpg",
    technology: "React.js",
    category: "Dashboard",
    description:
      "An application for managing employees, attendance and departments.",
  },
  {
    id: 3,
    title: "Automatic Vehicle Counter",
    image: "/images/vehicle-counter.jpg",
    technology: "YOLOv8",
    category: "Computer Vision",
    description:
      "A computer vision project for detecting and counting vehicles.",
  },
];

function FeaturedWorks() {
  return (
    <section className="featured-works container" id="works">

      <h2>Featured works</h2>

      {/* Render each project dynamically */}
      {projects.map((project) => (
        <article className="work-card" key={project.id}>

          <img src={project.image} alt={project.title} />

          <div className="work-content">
            <h3>{project.title}</h3>

            <div className="work-meta">
              <span className="tech-badge">
                {project.technology}
              </span>

              <span className="work-category">
                {project.category}
              </span>
            </div>

            <p>{project.description}</p>
          </div>

        </article>
      ))}

    </section>
  );
}

export default FeaturedWorks;