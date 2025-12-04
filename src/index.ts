// src/index.ts

import { createInterface } from "readline/promises";
import { stdin as input, stdout as output } from "process";
import { randomUUID } from "crypto";

import { Task, TaskStatus } from "./types";
import { loadTasks, saveTasks } from "./storage";

async function main() {
    const rl = createInterface({ input, output });

    let tasks: Task[] = await loadTasks();

    async function pause() {
        await rl.question("\nPress Enter to continue...");
    }

    function printTasks() {
        if (tasks.length === 0) {
            console.log("\nNo tasks yet. 🎉");
            return;
        }

        console.log("\nYour tasks:");
        tasks.forEach((task, index) => {
            const statusIcon = task.status === TaskStatus.Done ? "✅" : "⏳";
            const due = task.dueDate ? ` (due: ${task.dueDate})` : "";
            console.log(
                `${index + 1}. ${statusIcon} [${task.id.slice(0, 8)}] ${task.title}${due}`
            );
        });
    }

    async function addTask() {
        const title = (await rl.question("Task title: ")).trim();

        if (!title) {
            console.log("Title cannot be empty.");
            return;
        }

        const dueInput = (await rl.question("Due date (YYYY-MM-DD, optional): ")).trim();
        const now = new Date().toISOString();

        const newTask: Task = {
            id: randomUUID(),
            title,
            status: TaskStatus.Pending,
            createdAt: now,
            dueDate: dueInput || undefined,
        };

        tasks.push(newTask);
        await saveTasks(tasks);
        console.log("Task added ✅");
    }

    async function markTaskDone() {
        printTasks();

        if (tasks.length === 0) {
            return;
        }

        const inputIndex = await rl.question(
            "\nEnter the number of the task to mark as done: "
        );
        const index = Number(inputIndex) - 1;

        if (Number.isNaN(index) || index < 0 || index >= tasks.length) {
            console.log("Invalid task number.");
            return;
        }

        tasks[index].status = TaskStatus.Done;
        await saveTasks(tasks);
        console.log("Task marked as done ✅");
    }

    async function deleteTask() {
        printTasks();

        if (tasks.length === 0) {
            return;
        }

        const inputIndex = await rl.question(
            "\nEnter the number of the task to delete: "
        );
        const index = Number(inputIndex) - 1;

        if (Number.isNaN(index) || index < 0 || index >= tasks.length) {
            console.log("Invalid task number.");
            return;
        }

        const [removed] = tasks.splice(index, 1);
        await saveTasks(tasks);
        console.log(`Deleted task: "${removed.title}" ❌`);
    }

    let running = true;

    while (running) {
        console.clear();
        console.log("=== TypeScript Todo CLI ===");
        console.log("1. List tasks");
        console.log("2. Add task");
        console.log("3. Mark task as done");
        console.log("4. Delete task");
        console.log("5. Exit");

        const choice = (await rl.question("\nChoose an option (1-5): ")).trim();

        console.log();

        switch (choice) {
            case "1":
                printTasks();
                await pause();
                break;
            case "2":
                await addTask();
                await pause();
                break;
            case "3":
                await markTaskDone();
                await pause();
                break;
            case "4":
                await deleteTask();
                await pause();
                break;
            case "5":
                running = false;
                break;
            default:
                console.log("Unknown option. Please choose 1–5.");
                await pause();
                break;
        }
    }

    rl.close();
    console.log("Goodbye! 👋");
}

main().catch((err) => {
    console.error("Unexpected error:", err);
    process.exit(1);
});
