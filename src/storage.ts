// src/storage.ts

import { promises as fs } from "fs";
import path from "path";
import { Task } from "./types";

const DATA_FILE = path.join(__dirname, "..", "tasks.json");

export async function loadTasks(): Promise<Task[]> {
    try {
        const data = await fs.readFile(DATA_FILE, "utf-8");
        const parsed: Task[] = JSON.parse(data);
        return parsed;
    } catch (err: any) {
        // If file doesn't exist yet, start with empty list
        if (err.code === "ENOENT") {
            return [];
        }
        throw err;
    }
}

export async function saveTasks(tasks: Task[]): Promise<void> {
    const json = JSON.stringify(tasks, null, 2);
    await fs.writeFile(DATA_FILE, json, "utf-8");
}
