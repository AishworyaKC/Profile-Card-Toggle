import React from "react";
import ProfileCard from "./components/ProfileCard";

const App = () => {
  const profiles = [
    {
      id: 1,
      name: "Aveline",
      role: "Frontend Developer",
      img: "/images/girly.jpg",
      bio: "I love building UI",
      location: "Kathmandu",
    },
    {
      id: 2,
      name: "Sophia",
      role: "UI Designer",
      img: "/images/designer.jpeg",
      bio: "Design is my passion",
      location: "Pokhara",
    },
    {
      id: 3,
      name: "Emma",
      role: "Backend Developer",
      img: "/images/developer.jpeg",
      bio: "I love APIs",
      location: "Lalitpur",
    },
  ];
  return (
    <div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {profiles.map((item) => (
          <ProfileCard
            key={item.id}
            name={item.name}
            role={item.role}
            img={item.img}
            bio={item.bio}
            location={item.location}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
