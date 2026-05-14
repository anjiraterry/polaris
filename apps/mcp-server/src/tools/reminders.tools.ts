export const reminderTools = [
  {
    name: "create_reminder",
    description: "Creates a one-time or recurring reminder.",
    inputSchema: {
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
    inputSchema: {
      type: "object",
      required: ["reminder_id"],
      properties: { reminder_id: { type: "string" } }
    }
  },
  {
    name: "toggle_reminder",
    description: "Enables or disables a reminder without deleting it.",
    inputSchema: {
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
    inputSchema: {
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
  }
];
