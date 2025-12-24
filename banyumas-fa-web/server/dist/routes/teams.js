"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const teamsController_1 = require("../controllers/teamsController");
const router = express_1.default.Router();
// Route to get all teams
router.get('/', teamsController_1.getTeams);
// Route to create a new team
router.post('/', teamsController_1.createTeam);
// Route to update a team by ID
router.put('/:id', teamsController_1.updateTeam);
// Route to delete a team by ID
router.delete('/:id', teamsController_1.deleteTeam);
exports.default = router;
