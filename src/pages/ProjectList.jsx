import React from "react";
import ProjectList from "../components/ProjectList";
import TitleBox from "../components/TitleBox";
import { Container } from "react-bootstrap";
import Layout from "../components/Layout";
const ProjectListPage = () => {
  return (
    <Layout>
      <section className="page-section" id='projects'>
        <TitleBox
          heading="My Projects"
          description="A selection of my recent work"
        />
        <Container>
          <ProjectList />
        </Container>
      </section>
    </Layout>
  );
};
export default ProjectListPage;
