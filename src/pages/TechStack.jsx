import React from 'react';
import TitleBox from '../components/TitleBox';
import TechStack from '../components/TechStack';
import Layout from '../components/Layout';

const TechStackPage = () => (
  <Layout>
    <section className="page-section" id="tech-stack" aria-labelledby="tech-stack-page-heading">
      <TitleBox
        heading="My Tech Stack"
        description="Technologies I work with"
      />
      <h2 id="tech-stack-page-heading" className="sr-only">Technologies</h2>
      <TechStack />
    </section>
  </Layout>
);

export default TechStackPage;
