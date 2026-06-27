import { useState } from "react";
import { motion } from "framer-motion";
import { FiStar, FiGitBranch, FiGithub } from "react-icons/fi";
import { personalInfo } from "../../data/personal";
import SectionHeading from "../common/SectionHeading";
import { fadeUp } from "../../utils/animations";

const languageColors = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  PHP: "#4F5D95",
  CSS: "#563d7c",
  HTML: "#e34c26",
  Python: "#3572A5",
  React: "#61dafb",
};

// Static fallback data
const staticRepos = [
  {
    id: 1,
    name: "Full-Stack E-Commerce Platform",
    description:
      "A complete e-commerce solution with React, Node.js, and MongoDB",
    html_url: "https://github.com/Afzaal-Web",
    language: "JavaScript",
    stargazers_count: 45,
    forks_count: 12,
  },
  {
    id: 2,
    name: "WordPress Custom Theme Engine",
    description:
      "Advanced WordPress theme framework with custom post types and taxonomies",
    html_url: "https://github.com/Afzaal-Web",
    language: "PHP",
    stargazers_count: 38,
    forks_count: 8,
  },
  {
    id: 3,
    name: "React Dashboard Analytics",
    description:
      "Interactive analytics dashboard with real-time data visualization",
    html_url: "https://github.com/Afzaal-Web",
    language: "React",
    stargazers_count: 52,
    forks_count: 15,
  },
  {
    id: 4,
    name: "AI Automation Workflow Tool",
    description: "Intelligent automation system powered by machine learning",
    html_url: "https://github.com/Afzaal-Web",
    language: "Python",
    stargazers_count: 67,
    forks_count: 22,
  },
  {
    id: 5,
    name: "Database Query Optimizer",
    description: "Advanced MySQL query optimizer and performance analyzer",
    html_url: "https://github.com/Afzaal-Web",
    language: "JavaScript",
    stargazers_count: 41,
    forks_count: 10,
  },
  {
    id: 6,
    name: "UI Component Library",
    description: "Reusable React component library with TypeScript support",
    html_url: "https://github.com/Afzaal-Web",
    language: "TypeScript",
    stargazers_count: 55,
    forks_count: 18,
  },
];

const staticStats = {
  repos: 24,
  followers: 156,
  following: 89,
  created: 2019,
};

function GitHubSection() {
  const [repos] = useState(staticRepos);
  const [stats] = useState(staticStats);

  const topLanguages = [
    { name: "JavaScript", percent: 35 },
    { name: "PHP", percent: 25 },
    { name: "TypeScript", percent: 20 },
    { name: "CSS", percent: 12 },
    { name: "HTML", percent: 8 },
  ];

  return (
    <section id="github" className="github-section section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Open Source"
          title="GitHub Activity"
          subtitle={`@${personalInfo.githubUsername} — Building in public`}
        />

        {stats && (
          <motion.div
            className="github-stats-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            {[
              { value: stats.repos, label: "Public Repos" },
              { value: stats.followers, label: "Followers" },
              { value: stats.following, label: "Following" },
              { value: stats.created, label: "GitHub Since" },
            ].map((item) => (
              <div key={item.label} className="github-stat-card glass-card">
                <div className="github-stat-value">{item.value}</div>
                <div className="github-stat-label">{item.label}</div>
              </div>
            ))}
          </motion.div>
        )}

        <motion.div
          className="github-contribution glass-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <img
            src={`https://ghchart.rshah.org/${personalInfo.githubUsername}`}
            alt={`${personalInfo.githubUsername} GitHub contribution graph`}
            loading="lazy"
          />
        </motion.div>

        <div className="row g-4">
          <div className="col-lg-5">
            <motion.div
              className="github-languages glass-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <h4 className="mb-4">Top Languages</h4>
              {topLanguages.map((lang) => (
                <div key={lang.name} className="language-bar">
                  <div className="language-bar-header">
                    <span className="language-bar-name">{lang.name}</span>
                    <span className="language-bar-percent">
                      {lang.percent}%
                    </span>
                  </div>
                  <div className="language-bar-track">
                    <div
                      className="language-bar-fill"
                      style={{
                        width: `${lang.percent}%`,
                        backgroundColor: languageColors[lang.name] || "#FFB347",
                      }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="col-lg-7">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <h4 className="mb-4">Recent Repositories</h4>
              {repos.length > 0 ? (
                <div className="github-repos-grid">
                  {repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="github-repo-card glass-card"
                    >
                      <div className="github-repo-name">{repo.name}</div>
                      <p className="github-repo-desc">
                        {repo.description || "No description available"}
                      </p>
                      <div className="github-repo-meta">
                        {repo.language && <span>{repo.language}</span>}
                        <span>
                          <FiStar size={12} /> {repo.stargazers_count}
                        </span>
                        <span>
                          <FiGitBranch size={12} /> {repo.forks_count}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No repositories available</p>
              )}
            </motion.div>
          </div>
        </div>

        <div className="text-center">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="github-profile-link"
          >
            <FiGithub /> View Full GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}

export default GitHubSection;
