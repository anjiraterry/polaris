export const taskTools = [
  {
    name: "create_task",
    description: "Creates a task. Can be standalone, under a goal, or under a milestone.",
    inputSchema: {
      type: "object",
      required: ["title"],
      properties: {
        title: { type: "string" },
        goal_id: { type: "string" },
        milestone_id: { type: "string" },
        priority: { type: "string", enum: ["high","medium","low"] },
        due_date: { type: "string" }
      }
    }
  },
  {
    name: "complete_task",
    description: "Marks a task as completed.",
    inputSchema: {
      type: "object",
      required: ["task_id"],
      properties: {
        task_id: { type: "string" }
      }
    }
  },
  {
    name: "delete_task",
    description: "Deletes a task. DESTRUCTIVE — confirm for important tasks.",
    inputSchema: {
      type: "object",
      required: ["task_id"],
      properties: {
        task_id: { type: "string" }
      }
    }
  }
];
