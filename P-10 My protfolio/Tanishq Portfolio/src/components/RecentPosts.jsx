import React from "react";

// Sample blog post data
const posts = [
  {
    id: 1,
    title: "Understanding React Components",
    category: "React | Frontend",
    description:
      "Understanding reusable components, props and state in React applications.",
  },
  {
    id: 2,
    title: "Building REST APIs with Express",
    category: "Node.js | Backend",
    description: "Learning how to create REST APIs using Node.js and Express.",
  },
];

const RecentPosts = () => {
  return (
    <section className="recent-posts" id="blog">
      <div className="container">
        <div className="section-header">
          <h2>Recent posts</h2>
        </div>

        {/* Render cards dynamically */}
        <div className="post-grid">
          {posts.map((post) => (
            <article className="post-card" key={post.id}>
              <h3>{post.title}</h3>
              <p className="post-category">{post.category}</p>
              <p>{post.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentPosts;
