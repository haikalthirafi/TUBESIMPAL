import { Request, Response } from 'express';
export declare const getTeams: (req: Request, res: Response) => void;
export declare const createTeam: (req: Request, res: Response) => void;
export declare const updateTeam: (req: Request, res: Response) => Response<any, Record<string, any>> | undefined;
export declare const deleteTeam: (req: Request, res: Response) => void;
