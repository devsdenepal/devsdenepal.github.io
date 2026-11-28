import React from 'react';
import { Container } from 'react-bootstrap';
import achievements from '../data/achievements.json';
import events from '../data/events.json';
import AchievementCard from '../components/AchievementCard';
import EventCard from '../components/EventCard';
import Layout from '../components/Layout';

const renderGrid = (items, renderItem) => (
  <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
    {items.map(renderItem)}
  </div>
);

const AchievementsEventsPage = () => {
  const featuredAchievements = achievements.achievements.filter((a) => a.featured);
  const otherAchievements = achievements.achievements.filter((a) => !a.featured);

  const featuredEvents = events.events.filter((e) => e.featured);
  const otherEvents = events.events.filter((e) => !e.featured);

  return (
    <Layout>
      <Container>
        <h1 style={{ marginBottom: '0.5rem' }}>Achievements &amp; Events</h1>
        <p style={{ marginBottom: '2rem', color: 'var(--color-text-paragraph)', fontSize: '1rem', lineHeight: 1.55 }}>
          A structured record of professional recognition, technical events, hackathons, workshops,
          and community activities. Verification status is shown for each record. Certifications
          and credentials are maintained in the separate credentials archive on the About page.
        </p>

        {featuredAchievements.length > 0 && (
          <section className="page-section" aria-labelledby="featured-achievements-heading">
            <h2 id="featured-achievements-heading">Featured Achievements</h2>
            {renderGrid(featuredAchievements, (a) => <AchievementCard key={a.name} {...a} />)}
          </section>
        )}

        {otherAchievements.length > 0 && (
          <section className="page-section" aria-labelledby="achievements-heading">
            <h2 id="achievements-heading">Achievements</h2>
            {renderGrid(otherAchievements, (a) => <AchievementCard key={a.name} {...a} />)}
          </section>
        )}

        {featuredEvents.length > 0 && (
          <section className="page-section" aria-labelledby="featured-events-heading">
            <h2 id="featured-events-heading">Featured Events</h2>
            {renderGrid(featuredEvents, (e) => <EventCard key={e.name} {...e} />)}
          </section>
        )}

        {otherEvents.length > 0 && (
          <section className="page-section" aria-labelledby="events-heading">
            <h2 id="events-heading">Events</h2>
            {renderGrid(otherEvents, (e) => <EventCard key={e.name} {...e} />)}
          </section>
        )}
      </Container>
    </Layout>
  );
};

export default AchievementsEventsPage;
