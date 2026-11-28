import React from 'react';

function TitleBox({ heading, description }) {
  return (
    <div className="titleBoxContainer">
      {heading && <h3>{heading}</h3>}
      {description && <p className="titleBoxContainer-description">{description}</p>}
    </div>
  );
}

export default TitleBox;
