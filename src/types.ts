// src/types.ts

export enum TaskStatus {
    Pending = "PENDING",
    Done = "DONE",
}

export interface Task {
    id: string;
    title: string;
    status: TaskStatus;
    createdAt: string;
    dueDate?: string;
}
