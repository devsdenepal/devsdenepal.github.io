import React from "react";
import TitleBox from "../components/TitleBox";
import TechStack from "../components/TechStack";
import { Container } from "react-bootstrap";
import Layout from "../components/Layout";
const TechStackPage = () => {
   return (
    <Layout>
      <section className="page-section" id='tech-stack'>
        <TitleBox
          heading="My Tech Stack"
          description="Technologies I've been working with recently"
        />
        <Container>
          <TechStack />
        </Container>
      </section>
    </Layout>
   );
};
export default TechStackPage;
