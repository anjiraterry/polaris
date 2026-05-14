export const readTools = [
  {
    name: "get_goals",
    description: "Retrieves user's goals. Use to answer questions about progress or find goal IDs.",
    inputSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["active","paused","completed","archived"] },
        category: { type: "string" }
      }
    }
  },
  {
    name: "get_habits",
    description: "Retrieves user's habits and streaks.",
    inputSchema: {
      type: "object",
      properties: {
        include_inactive: { type: "boolean", default: false }
      }
    }
  },
  {
    name: "get_today_summary",
    description: "Everything due or scheduled for today: tasks, habits, reminders.",
    inputSchema: {
      type: "object",
      properties: {}
    }
  },
  {
    name: "get_reminders",
    description: "Lists user's reminders.",
    inputSchema: {
      type: "object",
      properties: {
        entity_type: { type: "string", enum: ["goal","habit","task","general"] },
        active_only: { type: "boolean", default: true }
      }
    }
  },
  {
    name: "get_streak",
    description: "Gets current streak data for a specific habit.",
    inputSchema: {
      type: "object",
      required: ["habit_id"],
      properties: {
        habit_id: { type: "string" }
      }
    }
  }
];
