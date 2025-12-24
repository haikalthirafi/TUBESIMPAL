export interface Team {
    id: number;
    name: string;
    logoUrl: string;
    description: string;
    players: Player[];
}

export interface Player {
    id: number;
    name: string;
    position: string;
    age: number;
    nationality: string;
}

export interface ContactForm {
    name: string;
    email: string;
    message: string;
}