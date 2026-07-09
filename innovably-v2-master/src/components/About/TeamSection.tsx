import TeamMember from "./TeamMember";
import EmmyPhoto from "../../assets/Emmanuel_Majariwa.jpeg";
import BethPhoto from "../../assets/Bethelhem_Feleke.jpeg";
import DanPhoto from "../../assets/Dan_Ngenzi_Ruty.jpeg";
import KashifPhoto from "../../assets/kashif-bin-umer.png";

const teamMembers = [
  {
    name: "Emmanuel Majariwa",
    role: "Founder & CEO",
    photoUrl: EmmyPhoto,
  },
  {
    name: "Dan Ngenzi Ruty",
    role: "Co-founder & CTO",
    photoUrl: DanPhoto,
  },
  {
    name: "Bethelhem Feleke",
    role: "Product Developer",
    photoUrl: BethPhoto,
  },
  {
    name: "Kashif Bin Umer",
    role: "AI Engineer",
    photoUrl: KashifPhoto,
  },
];

const TeamSection = () => {
  return (
    <div className="mt-20">
      <div className="text-center mb-16">
        <h3 className="text-3xl font-bold mb-4">Meet Our Team</h3>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Our diverse team of experts brings together years of experience in
          technology, design, and business strategy to deliver exceptional
          results.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto">
        {teamMembers.map((member, index) => (
          <TeamMember
            key={index}
            name={member.name}
            role={member.role}
            photoUrl={member.photoUrl}
          />
        ))}
      </div>
    </div>
  );
};

export default TeamSection;
