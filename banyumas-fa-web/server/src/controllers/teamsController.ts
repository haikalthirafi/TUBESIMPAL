import { Request, Response } from 'express';

// Minimal in-memory teams store for demo purposes
let teams = [
    { id: 1, name: 'Persibas Banyumas', founded: 1950, stadium: 'Stadion Unknown', coach: 'Coach A', players: [] },
];

export const getTeams = (req: Request, res: Response) => {
    res.json(teams);
};

export const createTeam = (req: Request, res: Response) => {
    const newTeam = { id: Date.now(), ...req.body };
    teams.push(newTeam);
    res.status(201).json(newTeam);
};

export const updateTeam = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const idx = teams.findIndex(t => t.id === id);
    if (idx === -1) return res.status(404).json({ message: 'Team not found' });
    teams[idx] = { ...teams[idx], ...req.body };
    res.json(teams[idx]);
};

export const deleteTeam = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    teams = teams.filter(t => t.id !== id);
    res.status(204).end();
};
