export const habitTools = [
  {
    name: "create_habit",
    description: "Creates a new recurring habit.",
    inputSchema: {
      type: "object",
      required: ["title", "frequency_type"],
      properties: {
        title: { type: "string" },
        category: { type: "string", enum: ["health","career","learning","finance","relationships","personal","other"] },
        goal_id: { type: "string", description: "Optional — links habit to a goal" },
        frequency_type: { type: "string", enum: ["daily","weekly","custom"] },
        frequency_days: {
          type: "array",
          items: { type: "number", minimum: 0, maximum: 6 },
          description: "0=Sunday … 6=Saturday"
        },
        target_count: { type: "number", default: 1 }
      }
    }
  },
  {
    name: "log_habit",
    description: "Logs a habit as completed, missed, or skipped.",
    inputSchema: {
      type: "object",
      required: ["habit_id", "status"],
      properties: {
        habit_id: { type: "string" },
        status: { type: "string", enum: ["completed","missed","skipped"] },
        note: { type: "string" },
        logged_at: { type: "string", description: "ISO date. Defaults to today." }
      }
    }
  },
  {
    name: "delete_habit",
    description: "Deactivates a habit. DESTRUCTIVE — confirm user intent before calling.",
    inputSchema: {
      type: "object",
      required: ["habit_id"],
      properties: { habit_id: { type: "string" } }
    }
  }
];
