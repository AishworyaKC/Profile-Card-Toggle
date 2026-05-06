import React, { useState } from "react";

const ProfileCard = ({ name, role, img, bio, location }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  return (
    <div className="card" onClick={() => setIsFlipped(!isFlipped)}>
      <div className={`inner ${isFlipped ? "flipped" : ""}`}>
        <div className="front">
          <img src={img} />
          <div className="card-content">
            <h2>{name}</h2>
            <p>{role}</p>
          </div>
        </div>

        <div className="back">
          <div className="card-content">
            <p>Bio: {bio}</p>
            <p>Location: {location}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
