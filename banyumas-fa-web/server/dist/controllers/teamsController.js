"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTeam = exports.updateTeam = exports.createTeam = exports.getTeams = void 0;
// Minimal in-memory teams store for demo purposes
let teams = [
    { id: 1, name: 'Persibas Banyumas', founded: 1950, stadium: 'Stadion Unknown', coach: 'Coach A', players: [] },
];
const getTeams = (req, res) => {
    res.json(teams);
};
exports.getTeams = getTeams;
const createTeam = (req, res) => {
    const newTeam = Object.assign({ id: Date.now() }, req.body);
    teams.push(newTeam);
    res.status(201).json(newTeam);
};
exports.createTeam = createTeam;
const updateTeam = (req, res) => {
    const id = Number(req.params.id);
    const idx = teams.findIndex(t => t.id === id);
    if (idx === -1)
        return res.status(404).json({ message: 'Team not found' });
    teams[idx] = Object.assign(Object.assign({}, teams[idx]), req.body);
    res.json(teams[idx]);
};
exports.updateTeam = updateTeam;
const deleteTeam = (req, res) => {
    const id = Number(req.params.id);
    teams = teams.filter(t => t.id !== id);
    res.status(204).end();
};
exports.deleteTeam = deleteTeam;
