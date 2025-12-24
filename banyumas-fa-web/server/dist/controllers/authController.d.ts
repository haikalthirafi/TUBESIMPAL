import { Request, Response } from 'express';
export declare const login: (req: Request, res: Response) => Response<any, Record<string, any>> | undefined;
export declare const me: (req: Request, res: Response) => Response<any, Record<string, any>> | undefined;
