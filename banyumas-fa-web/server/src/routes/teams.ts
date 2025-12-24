import express from 'express';
import { getTeams, createTeam, updateTeam, deleteTeam } from '../controllers/teamsController';

const router = express.Router();

// Route to get all teams
router.get('/', getTeams);

// Route to create a new team
router.post('/', createTeam);

// Route to update a team by ID
router.put('/:id', updateTeam);

// Route to delete a team by ID
router.delete('/:id', deleteTeam);

export default router;