export const statuses = ["NEW", "IN_PROGRESS", "DONE"] as const;
export type Status = (typeof statuses)[number];
