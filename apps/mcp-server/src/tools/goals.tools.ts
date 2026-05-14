export const goalTools = [
  {
    name: "create_goal",
    description: "Creates a new goal for the user. Use when user wants to set a new objective, ambition, or target.",
    inputSchema: {
      type: "object",
      required: ["title", "category"],
      properties: {
        title: { type: "string" },
        description: { type: "string" },
        category: {
          type: "string",
          enum: ["health","career","learning","finance","relationships","personal","other"]
        },
        priority: { type: "string", enum: ["high","medium","low"], default: "medium" },
        target_date: { type: "string", description: "ISO 8601 date e.g. '2025-12-31'" }
      }
    }
  },
  {
    name: "update_goal",
    description: "Updates an existing goal's fields.",
    inputSchema: {
      type: "object",
      required: ["goal_id"],
      properties: {
        goal_id: { type: "string" },
        title: { type: "string" },
        description: { type: "string" },
        priority: { type: "string", enum: ["high","medium","low"] },
        target_date: { type: "string" },
        category: { type: "string" }
      }
    }
  },
  {
    name: "complete_goal",
    description: "Marks a goal as completed.",
    inputSchema: {
      type: "object",
      required: ["goal_id"],
      properties: { goal_id: { type: "string" } }
    }
  },
  {
    name: "delete_goal",
    description: "Archives a goal. DESTRUCTIVE — confirm user intent before calling.",
    inputSchema: {
      type: "object",
      required: ["goal_id"],
      properties: { goal_id: { type: "string" } }
    }
  },
  {
    name: "pause_goal",
    description: "Pauses a goal without deleting it.",
    inputSchema: {
      type: "object",
      required: ["goal_id"],
      properties: { goal_id: { type: "string" } }
    }
  },
  {
    name: "add_milestone",
    description: "Adds a milestone checkpoint to a goal.",
    inputSchema: {
      type: "object",
      required: ["goal_id", "title"],
      properties: {
        goal_id: { type: "string" },
        title: { type: "string" },
        description: { type: "string" },
        due_date: { type: "string" }
      }
    }
  }
];
