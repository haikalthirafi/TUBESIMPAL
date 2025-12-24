import React from 'react';
import TeamCard from '../components/TeamCard';

const Teams = () => {
    const teams = [
        { id: 1, name: 'Banyumas FC', description: 'A local football club based in Banyumas.' },
        { id: 2, name: 'Banyumas United', description: 'A competitive team in the regional league.' },
        { id: 3, name: 'Banyumas Warriors', description: 'Known for their strong defense and teamwork.' },
    ];

    return (
        <div>
            <h1>Teams of Banyumas Football Association</h1>
            <div className="team-list">
                {teams.map(team => (
                    <TeamCard key={team.id} team={team} />
                ))}
            </div>
        </div>
    );
};

export default Teams;