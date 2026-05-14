export const ALL_TOOLS = [
  // GOAL TOOLS
  {
    name: "create_goal",
    description: "Creates a new goal for the user. Use when user wants to set a new objective, ambition, or target.",
    input_schema: {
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
    input_schema: {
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
    input_schema: {
      type: "object",
      required: ["goal_id"],
      properties: { goal_id: { type: "string" } }
    }
  },
  {
    name: "delete_goal",
    description: "Archives a goal. DESTRUCTIVE — confirm user intent before calling.",
    input_schema: {
      type: "object",
      required: ["goal_id"],
      properties: { goal_id: { type: "string" } }
    }
  },
  {
    name: "pause_goal",
    description: "Pauses a goal without deleting it.",
    input_schema: {
      type: "object",
      required: ["goal_id"],
      properties: { goal_id: { type: "string" } }
    }
  },
  {
    name: "add_milestone",
    description: "Adds a milestone checkpoint to a goal.",
    input_schema: {
      type: "object",
      required: ["goal_id", "title"],
      properties: {
        goal_id: { type: "string" },
        title: { type: "string" },
        description: { type: "string" },
        due_date: { type: "string" }
      }
    }
  },
  // HABIT TOOLS
  {
    name: "create_habit",
    description: "Creates a new recurring habit.",
    input_schema: {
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
    input_schema: {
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
    input_schema: {
      type: "object",
      required: ["habit_id"],
      properties: { habit_id: { type: "string" } }
    }
  },
  // TASK TOOLS
  {
    name: "create_task",
    description: "Creates a task. Can be standalone, under a goal, or under a milestone.",
    input_schema: {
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
    input_schema: {
      type: "object",
      required: ["task_id"],
      properties: { task_id: { type: "string" } }
    }
  },
  {
    name: "delete_task",
    description: "Deletes a task. DESTRUCTIVE — confirm for important tasks.",
    input_schema: {
      type: "object",
      required: ["task_id"],
      properties: { task_id: { type: "string" } }
    }
  },
  // REMINDER TOOLS
  {
    name: "create_reminder",
    description: "Creates a one-time or recurring reminder.",
    input_schema: {
      type: "object",
      required: ["title", "reminder_type"],
      properties: {
        title: { type: "string" },
        body: { type: "string" },
        entity_type: { type: "string", enum: ["goal","habit","task","general"], default: "general" },
        entity_id: { type: "string" },
        reminder_type: { type: "string", enum: ["static","dynamic"] },
        cron_expression: {
          type: "string",
          description: "e.g. '0 21 * * *' = 9pm daily | '0 9 * * 1-5' = 9am weekdays"
        },
        scheduled_at: { type: "string", description: "ISO timestamp for one-time reminders" }
      }
    }
  },
  {
    name: "delete_reminder",
    description: "Deletes a reminder permanently.",
    input_schema: {
      type: "object",
      required: ["reminder_id"],
      properties: { reminder_id: { type: "string" } }
    }
  },
  {
    name: "toggle_reminder",
    description: "Enables or disables a reminder without deleting it.",
    input_schema: {
      type: "object",
      required: ["reminder_id", "active"],
      properties: {
        reminder_id: { type: "string" },
        active: { type: "boolean" }
      }
    }
  },
  {
    name: "update_reminder",
    description: "Changes a reminder's schedule or message.",
    input_schema: {
      type: "object",
      required: ["reminder_id"],
      properties: {
        reminder_id: { type: "string" },
        title: { type: "string" },
        body: { type: "string" },
        cron_expression: { type: "string" },
        scheduled_at: { type: "string" }
      }
    }
  },
  // READ TOOLS
  {
    name: "get_goals",
    description: "Retrieves user's goals. Use to answer questions about progress or find goal IDs.",
    input_schema: {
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
    input_schema: {
      type: "object",
      properties: { include_inactive: { type: "boolean", default: false } }
    }
  },
  {
    name: "get_today_summary",
    description: "Everything due or scheduled for today: tasks, habits, reminders.",
    input_schema: { type: "object", properties: {} }
  },
  {
    name: "get_reminders",
    description: "Lists user's reminders.",
    input_schema: {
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
    input_schema: {
      type: "object",
      required: ["habit_id"],
      properties: { habit_id: { type: "string" } }
    }
  }
];
