"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.morganMiddleware = exports.logger = void 0;
const winston_1 = __importDefault(require("winston"));
const morgan_1 = __importDefault(require("morgan"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const isProduction = process.env.NODE_ENV === 'production';
const level = isProduction ? 'warn' : 'http';
// Formato de desarrollo coloreado y limpio
const devFormat = winston_1.default.format.combine(winston_1.default.format.colorize(), winston_1.default.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), winston_1.default.format.printf(({ timestamp, level, message, ...metadata }) => {
    let msg = `${timestamp} [${level}]: ${message}`;
    if (Object.keys(metadata).length > 0) {
        msg += ` ${JSON.stringify(metadata)}`;
    }
    return msg;
}));
// Formato de producción estruturado en JSON
const prodFormat = winston_1.default.format.combine(winston_1.default.format.timestamp(), winston_1.default.format.json());
const transports = [
    new winston_1.default.transports.Console({
        format: isProduction ? prodFormat : devFormat,
    })
];
if (isProduction) {
    transports.push(new winston_1.default.transports.File({
        filename: 'logs/error.log',
        level: 'error',
        format: prodFormat
    }));
}
exports.logger = winston_1.default.createLogger({
    level,
    transports,
    exitOnError: false,
});
exports.morganMiddleware = (0, morgan_1.default)(':remote-addr - :method :url :status :res[content-length] - :response-time ms', {
    stream: {
        write: (message) => exports.logger.http(message.trim()),
    },
});
