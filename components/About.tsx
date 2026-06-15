'use client';

import { motion } from 'framer-motion';
import { experiences } from '@/lib/data';

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-foreground/70 leading-relaxed">
              With over 2 years of experience in data science and machine learning, I've developed a passion for
              transforming complex data into actionable insights. I specialize in building intelligent systems that
              solve real-world problems.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              My journey started with curiosity about how algorithms could reveal hidden patterns in data.
              Today, I lead projects that leverage AI and ML to drive business impact and innovation.
            </p>
            <div className="pt-6">
              <h3 className="text-xl font-semibold mb-4">Core Competencies</h3>
              <div className="grid grid-cols-2 gap-3">
                {['Machine Learning', 'Data Analysis', 'Python Development', 'Deep Learning', 'NLP', 'Statistical Analysis'].map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{ x: 5 }}
                    className="px-4 py-2 bg-primary/10 rounded-lg text-primary font-semibold text-sm"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Experience Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className="relative pl-6 pb-8"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-1 w-3 h-3 bg-primary rounded-full" />
                {/* Timeline line */}
                {index !== experiences.length - 1 && (
                  <div className="absolute left-1.5 top-6 w-0.5 h-12 bg-border" />
                )}

                <h3 className="font-semibold text-lg">{exp.title}</h3>
                <p className="text-primary text-sm">{exp.company}</p>
                <p className="text-foreground/50 text-sm mb-2">{exp.period}</p>
                <p className="text-foreground/70">{exp.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
