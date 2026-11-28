import React from 'react';

const TitleBox = ({ heading, description }) => (
  <div className="mb-8 flex flex-col gap-2">
    {heading && <h3>{heading}</h3>}
    {description && <p className="text-base text-text-paragraph">{description}</p>}
  </div>
);

export default TitleBox;
