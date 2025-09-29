"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/productsdb';
        const conn = mongoose_1.default.connection;
        await mongoose_1.default.connect(mongoURI, {});
        console.log(`✅ MongoDB Connected: ${conn.host}`);
        mongoose_1.default.connection.on('connected', () => {
            console.log('🔗 Mongoose connected to MongoDB');
        });
        mongoose_1.default.connection.on('error', (err) => {
            console.error('❌ MongoDB connection error:', err.message);
        });
        mongoose_1.default.connection.on('disconnected', () => {
            console.log('🔌 Mongoose disconnected');
        });
        process.on('SIGINT', async () => {
            await mongoose_1.default.connection.close();
            console.log('🛑 MongoDB connection closed through app termination');
            process.exit(0);
        });
    }
    catch (error) {
        if (error instanceof Error) {
            console.error('❌ Database connection failed:', error.message);
        }
        else {
            console.error('❌ Database connection failed:', error);
        }
        process.exit(1);
    }
};
exports.default = connectDB;
//# sourceMappingURL=db.js.map