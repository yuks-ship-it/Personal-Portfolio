'use client';

import { motion } from 'framer-motion';
import { skills } from '@/lib/data';
import { BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { useMemo } from 'react';

export function Skills() {
  const skillsByCategory = useMemo(() => {
    const grouped: { [key: string]: typeof skills } = {};
    skills.forEach((skill) => {
      if (!grouped[skill.category]) {
        grouped[skill.category] = [];
      }
      grouped[skill.category].push(skill);
    });
    return grouped;
  }, []);

  const categories = Object.keys(skillsByCategory);
  const radarData = categories.map((category) => {
    const avgLevel = Math.round(
      skillsByCategory[category].reduce((sum, s) => sum + s.level, 0) /
      skillsByCategory[category].length
    );
    return {
      category: category.replace('/', ' & '),
      value: avgLevel,
      fullMark: 100,
    };
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sm sm:text-base text-primary font-semibold tracking-widest mb-3">CORE COMPETENCIES</p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Technical Skills & Data Expertise</h2>
          <p className="text-foreground/60 max-w-2xl mt-4">Advanced capabilities in data analysis, machine learning, and business intelligence. Proficient across multiple domains and technologies.</p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full mt-6" />
        </motion.div>

        {/* Radar Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 bg-card/50 backdrop-blur-sm p-8 rounded-xl border border-border/50"
        >
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-2">Proficiency Matrix</h3>
            <p className="text-foreground/60 text-sm">Expertise level across key technical domains</p>
          </div>
          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="currentColor" className="opacity-20" />
                <PolarAngleAxis dataKey="category" stroke="currentColor" className="opacity-70" />
                <PolarRadiusAxis stroke="currentColor" className="opacity-30" />
                <Radar
                  name="Proficiency Level"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Skills by Category */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {categories.map((category) => (
            <motion.div key={category} variants={itemVariants} className="bg-card/50 backdrop-blur-sm p-8 rounded-xl border border-border/50 hover:border-primary/30 transition-colors">
              <div className="flex items-center mb-6">
                <div className="w-2 h-8 bg-gradient-to-b from-primary to-accent rounded-full mr-4" />
                <h3 className="text-xl font-bold">{category}</h3>
              </div>
              <div className="space-y-5">
                {skillsByCategory[category].map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-baseline gap-4">
                      <span className="font-medium text-foreground text-sm">{skill.name}</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-bold text-primary">{skill.level}</span>
                        <span className="text-xs text-foreground/50">/ 100</span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
