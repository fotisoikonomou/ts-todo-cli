"use strict";
// src/storage.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadTasks = loadTasks;
exports.saveTasks = saveTasks;
const fs_1 = require("fs");
const path_1 = __importDefault(require("path"));
const DATA_FILE = path_1.default.join(__dirname, "..", "tasks.json");
async function loadTasks() {
    try {
        const data = await fs_1.promises.readFile(DATA_FILE, "utf-8");
        const parsed = JSON.parse(data);
        return parsed;
    }
    catch (err) {
        // If file doesn't exist yet, start with empty list
        if (err.code === "ENOENT") {
            return [];
        }
        throw err;
    }
}
async function saveTasks(tasks) {
    const json = JSON.stringify(tasks, null, 2);
    await fs_1.promises.writeFile(DATA_FILE, json, "utf-8");
}
