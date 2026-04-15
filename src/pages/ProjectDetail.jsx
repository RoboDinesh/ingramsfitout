import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, MapPin } from 'lucide-react';
import { commercialProjects } from '../data/commercialProjects';
import { residentialProjects } from '../data/residentialProjects';
import { shopFittingProjects } from '../data/shopFittingProjects';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { projectSlug } = useParams();
  const navigate = useNavigate();
  
  // Search all datasets
  const allProjects = [
    ...commercialProjects, 
    ...residentialProjects, 
    ...shopFittingProjects
  ];
  const project = allProjects.find((p) => p.slug === projectSlug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="project-not-found">
        <h2>Project Not Found</h2>
        <Link to="/services" className="btn btn-outline">Back to Services</Link>
      </div>
    );
  }

  return (
    <div className="project-detail-page">
      <div className="container">
        <motion.div 
          className="back-nav"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <button onClick={() => navigate(-1)} className="back-link">
            <ArrowLeft size={18} /> Back to Projects
          </button>
        </motion.div>

        <section className="project-hero-section">
          <div className="project-header">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              {project.title}
            </motion.h1>
            <motion.div 
              className="project-meta-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="meta-item">
                <User size={16} />
                <div className="meta-content">
                  <span className="meta-label">Client</span>
                  <span className="meta-value">{project.client}</span>
                </div>
              </div>
              <div className="meta-item">
                <MapPin size={16} />
                <div className="meta-content">
                  <span className="meta-label">Location</span>
                  <span className="meta-value">{project.location}</span>
                </div>
              </div>
              <div className="meta-item">
                <Calendar size={16} />
                <div className="meta-content">
                  <span className="meta-label">Completed</span>
                  <span className="meta-value">{project.date}</span>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            className="project-main-image"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src={project.image} alt={project.title} />
          </motion.div>
        </section>

        <section className="project-description-section">
          <div className="description-grid">
            <div className="description-text">
              <span className="section-label">[ CASE STUDY ]</span>
              <p>
                The {project.title} project represents Ingrams Fitout's commitment to delivering premium commercial environments. 
                Our approach integrated {project.client}'s vision with high-end craftsmanship, ensuring every architectural detail 
                was executed to perfection.
              </p>
              <p>
                From the initial conception to the final handover in {project.location}, our team managed the entire technical scope, 
                blending innovative materials with timeless luxury design principles.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProjectDetail;
