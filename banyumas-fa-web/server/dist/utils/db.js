"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.queryDB = exports.connectDB = void 0;
const pg_1 = require("pg");
const pool = new pg_1.Pool({
    user: 'your_username',
    host: 'localhost',
    database: 'banyumas_football',
    password: 'your_password',
    port: 5432,
});
const connectDB = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield pool.connect();
        console.log('Database connected successfully');
    }
    catch (err) {
        console.error('Database connection error', err);
        throw err;
    }
});
exports.connectDB = connectDB;
const queryDB = (query, params) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const res = yield pool.query(query, params);
        return res.rows;
    }
    catch (err) {
        console.error('Database query error', err);
        throw err;
    }
});
exports.queryDB = queryDB;
