import React from 'react';
import achievements from '../data/achievements.json';
import events from '../data/events.json';
import AchievementCard from '../components/AchievementCard';
import EventCard from '../components/EventCard';
import { StaggerGrid } from '../components/Motion';

const renderGrid = (items, renderItem) => (
  <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
    {items.map(renderItem)}
  </StaggerGrid>
);

const AchievementsEventsPage = () => {
  const featuredAchievements = achievements.achievements.filter((achievement) => achievement.featured);
  const otherAchievements = achievements.achievements.filter((achievement) => !achievement.featured);
  const featuredEvents = events.events.filter((event) => event.featured);
  const otherEvents = events.events.filter((event) => !event.featured);

  return (
    <>
      <header className="mb-8">
        <h1 className="mb-3">Achievements &amp; Events</h1>
        <p className="text-base leading-relaxed text-text-paragraph">
          A structured record of professional recognition, technical events, hackathons,
          workshops, and community activities. Certifications and credentials are in the
          separate credentials archive on the About page.
        </p>
      </header>

      {featuredAchievements.length > 0 && (
        <section className="page-section" aria-labelledby="featured-achievements-heading">
          <h2 id="featured-achievements-heading" className="mb-8">Featured Achievements</h2>
          {renderGrid(featuredAchievements, (achievement) => (
            <AchievementCard key={achievement.name} achievement={achievement} />
          ))}
        </section>
      )}

      {otherAchievements.length > 0 && (
        <section className="page-section" aria-labelledby="achievements-heading">
          <h2 id="achievements-heading" className="mb-8">Achievements</h2>
          {renderGrid(otherAchievements, (achievement) => (
            <AchievementCard key={achievement.name} achievement={achievement} />
          ))}
        </section>
      )}

      {featuredEvents.length > 0 && (
        <section className="page-section" aria-labelledby="featured-events-heading">
          <h2 id="featured-events-heading" className="mb-8">Featured Events</h2>
          {renderGrid(featuredEvents, (event) => (
            <EventCard key={event.name} event={event} />
          ))}
        </section>
      )}

      {otherEvents.length > 0 && (
        <section className="page-section" aria-labelledby="events-heading">
          <h2 id="events-heading" className="mb-8">Events</h2>
          {renderGrid(otherEvents, (event) => (
            <EventCard key={event.name} event={event} />
          ))}
        </section>
      )}
    </>
  );
};

export default AchievementsEventsPage;
