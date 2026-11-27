import React from "react";
function TitleBox({ title, heading, description }){
    return(
        <>
        <div className="titleBoxContainer"  data-aos="fade-down">
            {title && <p className="titleBoxContainer-title">{title}</p>}
            {heading && <h3>{heading}</h3>}
            {description && <p className="titleBoxContainer-description">{description}</p>}
        </div>
        </>
    )
}

export default TitleBox;
