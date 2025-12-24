declare const connectDB: () => Promise<void>;
declare const queryDB: (query: string, params: any[]) => Promise<any[]>;
export { connectDB, queryDB };
