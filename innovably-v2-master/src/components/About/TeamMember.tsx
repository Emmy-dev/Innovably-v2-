interface TeamMemberProps {
  name: string;
  role: string;
  photoUrl: string;
}

const TeamMember = ({ name, role, photoUrl }: TeamMemberProps) => {
  return (
    <div className="group relative">
      <div className="relative overflow-hidden rounded-2xl shadow-xl transform transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl border border-gray-200/50">
        <div className="w-full aspect-square flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
          <img
            src={photoUrl}
            alt={name}
            className="w-full h-full object-cover object-center transition-all duration-500 group-hover:scale-110"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />
        <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/95 via-black/70 to-transparent rounded-b-2xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <h4 className="text-base font-bold text-white drop-shadow-lg mb-1 truncate">{name}</h4>
          <p className="text-blue-100 font-medium text-sm drop-shadow-lg truncate">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default TeamMember;