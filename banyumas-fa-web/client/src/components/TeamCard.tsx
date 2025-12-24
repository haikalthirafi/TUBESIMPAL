import React from 'react';

interface Team {
    id: number;
    name: string;
    description?: string;
    logo?: string;
}

interface TeamCardProps {
    team: Team;
}

const TeamCard: React.FC<TeamCardProps> = ({ team }) => {
    const { name, description, logo } = team;
    const img = logo || '/default-team.png';
    return (
        <div className="team-card">
            <img src={img} alt={`${name} logo`} className="team-logo" />
            <h3 className="team-name">{name}</h3>
            <p className="team-description">{description}</p>
        </div>
    );
};

export default TeamCard;