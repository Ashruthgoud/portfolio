'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Calendar, User, Tag } from 'lucide-react';
import { CaseStudy } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface CaseStudyDetailProps {
  caseStudy: CaseStudy;
}

export default function CaseStudyDetail({ caseStudy }: CaseStudyDetailProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-accent-50 pt-24 pb-16">
        <div className="container-custom section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Button asChild variant="ghost" className="mb-8">
              <Link href="/main#case-studies">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Case Studies
              </Link>
            </Button>

            <div className="max-w-4xl">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                  {caseStudy.category}
                </span>
                {caseStudy.technologies.slice(0, 2).map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-4">
                {caseStudy.title}
              </h1>
              <p className="text-2xl text-gray-600 mb-8">{caseStudy.tagline}</p>

              <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{caseStudy.role}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{caseStudy.period}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <div className="container-custom section-padding">
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Problem & Solution */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">The Problem</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">{caseStudy.problem}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">The Solution</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">{caseStudy.solution}</p>
                </CardContent>
              </Card>
            </div>
          </motion.section>

          {/* Challenge & Approach */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-heading font-bold">Challenge & Approach</h2>
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Challenge</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{caseStudy.challenge}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">My Approach</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{caseStudy.approach}</p>
                </CardContent>
              </Card>
            </div>
          </motion.section>

          {/* User Personas */}
          {caseStudy.userPersonas && caseStudy.userPersonas.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-heading font-bold mb-6">User Personas</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {caseStudy.userPersonas.map((persona, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-xl">{persona.name}, {persona.age}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Goals</h4>
                        <ul className="space-y-1">
                          {persona.goals.map((goal, goalIndex) => (
                            <li key={goalIndex} className="text-sm text-gray-600 flex items-start gap-2">
                              <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-1.5 flex-shrink-0"></span>
                              {goal}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Pain Points</h4>
                        <ul className="space-y-1">
                          {persona.painPoints.map((point, pointIndex) => (
                            <li key={pointIndex} className="text-sm text-gray-600 flex items-start gap-2">
                              <span className="w-1.5 h-1.5 bg-accent-600 rounded-full mt-1.5 flex-shrink-0"></span>
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.section>
          )}

          {/* User Journey */}
          {caseStudy.userJourney && caseStudy.userJourney.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-heading font-bold mb-6">User Journey</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {caseStudy.userJourney.map((step, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                          {step.step}
                        </div>
                        <div className="flex-1 pb-4 border-b border-gray-200 last:border-0">
                          <p className="font-semibold text-gray-900 mb-1">{step.action}</p>
                          <p className="text-sm text-gray-600">Feeling: {step.emotion}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.section>
          )}

          {/* Process */}
          {caseStudy.process && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-heading font-bold mb-6">Design Process</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(caseStudy.process).map(([key, value]) => (
                  <Card key={key}>
                    <CardHeader>
                      <CardTitle className="text-xl capitalize">{key}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700">{value}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.section>
          )}

          {/* Design System */}
          {caseStudy.designSystem && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-heading font-bold mb-6">Design System</h2>
              <Card>
                <CardContent className="pt-6 space-y-6">
                  {caseStudy.designSystem.colors && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Colors</h4>
                      <div className="flex flex-wrap gap-3">
                        {caseStudy.designSystem.colors.map((color, index) => (
                          <div key={index} className="px-4 py-2 bg-gray-50 rounded-lg text-sm">
                            {color}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {caseStudy.designSystem.typography && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Typography</h4>
                      <ul className="space-y-2">
                        {caseStudy.designSystem.typography.map((font, index) => (
                          <li key={index} className="text-sm text-gray-600">
                            {font}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {caseStudy.designSystem.components && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Components</h4>
                      <div className="flex flex-wrap gap-2">
                        {caseStudy.designSystem.components.map((component, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm"
                          >
                            {component}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.section>
          )}

          {/* Highlights */}
          {caseStudy.highlights && caseStudy.highlights.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-heading font-bold mb-6">Key Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {caseStudy.highlights.map((highlight, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">
                          {index + 1}
                        </div>
                        <p className="text-gray-700">{highlight}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.section>
          )}

          {/* Outcome */}
          {caseStudy.outcome && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-heading font-bold">Outcome & Learnings</h2>
              {caseStudy.outcome.metrics && caseStudy.outcome.metrics.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Key Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {caseStudy.outcome.metrics.map((metric, index) => (
                        <li key={index} className="text-gray-700 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2 flex-shrink-0"></span>
                          {metric}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Learnings</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {caseStudy.outcome.learnings.map((learning, index) => (
                      <li key={index} className="text-gray-700 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-accent-600 rounded-full mt-2 flex-shrink-0"></span>
                        {learning}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              {caseStudy.outcome.nextSteps && caseStudy.outcome.nextSteps.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Next Steps</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {caseStudy.outcome.nextSteps.map((step, index) => (
                        <li key={index} className="text-gray-700 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-playful-teal rounded-full mt-2 flex-shrink-0"></span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </motion.section>
          )}

          {/* CTA */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <Card className="bg-gradient-to-br from-primary-50 to-accent-50 border-primary-200">
              <CardContent className="pt-6">
                <h3 className="text-2xl font-heading font-bold mb-4">Interested in working together?</h3>
                <p className="text-gray-600 mb-6">
                  Let's discuss how we can create amazing user experiences together.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" variant="default">
                    <Link href="/main#contact">Get in Touch</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href="/main#case-studies">View More Projects</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

