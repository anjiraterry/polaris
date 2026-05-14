import express from 'express';
import cors from 'cors';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { SSEServerTransport } from '@modelcontextprotocol/sdk/server/sse.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { goalTools } from './src/tools/goals.tools';
import { habitTools } from './src/tools/habits.tools';
import { taskTools } from './src/tools/tasks.tools';
import { reminderTools } from './src/tools/reminders.tools';
import { readTools } from './src/tools/read.tools';
import { PolarisApiClient } from './src/client';

const app = express();
app.use(cors());
app.use(express.json());

const server = new Server(
  {
    name: 'polaris-mcp-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

const api = new PolarisApiClient(
  process.env.POLARIS_API_URL || 'http://localhost:3000',
  process.env.MCP_SHARED_SECRET || 'fallback_secret'
);

const allTools = [
  ...goalTools,
  ...habitTools,
  ...taskTools,
  ...reminderTools,
  ...readTools,
];

// List tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: allTools,
  };
});

// Call tool
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const toolArgs = (args || {}) as any;
  const userId = toolArgs.userId;

  if (!userId) {
    throw new Error('userId is required for all tool calls');
  }

  const respond = (data: unknown) => ({
    content: [{ type: "text" as const, text: JSON.stringify(data) }]
  });

  try {
    switch (name) {
      // GOALS
      case "create_goal":       return respond(await api.post(`/internal/goals`, toolArgs, userId));
      case "update_goal":       return respond(await api.patch(`/internal/goals/${toolArgs.goal_id}`, toolArgs, userId));
      case "complete_goal":     return respond(await api.patch(`/internal/goals/${toolArgs.goal_id}/status`, { status: "completed" }, userId));
      case "delete_goal":       return respond(await api.delete(`/internal/goals/${toolArgs.goal_id}`, userId));
      case "pause_goal":        return respond(await api.patch(`/internal/goals/${toolArgs.goal_id}/status`, { status: "paused" }, userId));
      case "add_milestone":     return respond(await api.post(`/internal/goals/${toolArgs.goal_id}/milestones`, toolArgs, userId));
      // HABITS
      case "create_habit":      return respond(await api.post(`/internal/habits`, toolArgs, userId));
      case "log_habit":         return respond(await api.post(`/internal/habits/${toolArgs.habit_id}/log`, toolArgs, userId));
      case "delete_habit":      return respond(await api.patch(`/internal/habits/${toolArgs.habit_id}/toggle`, { active: false }, userId));
      // TASKS
      case "create_task":       return respond(await api.post(`/internal/tasks`, toolArgs, userId));
      case "complete_task":     return respond(await api.patch(`/internal/tasks/${toolArgs.task_id}/complete`, {}, userId));
      case "delete_task":       return respond(await api.delete(`/internal/tasks/${toolArgs.task_id}`, userId));
      // REMINDERS
      case "create_reminder":   return respond(await api.post(`/internal/reminders`, toolArgs, userId));
      case "delete_reminder":   return respond(await api.delete(`/internal/reminders/${toolArgs.reminder_id}`, userId));
      case "toggle_reminder":   return respond(await api.patch(`/internal/reminders/${toolArgs.reminder_id}/toggle`, { active: toolArgs.active }, userId));
      case "update_reminder":   return respond(await api.patch(`/internal/reminders/${toolArgs.reminder_id}`, toolArgs, userId));
      // READ
      case "get_goals":         return respond(await api.get(`/internal/goals`, toolArgs, userId));
      case "get_habits":        return respond(await api.get(`/internal/habits`, {}, userId));
      case "get_today_summary": return respond(await api.get(`/internal/analytics/summary`, {}, userId));
      case "get_reminders":     return respond(await api.get(`/internal/reminders`, toolArgs, userId));
      case "get_streak":        return respond(await api.get(`/internal/habits/${toolArgs.habit_id}/streak`, {}, userId));

      default:
        throw new Error(`Tool not found: ${name}`);
    }
  } catch (error: any) {
    return {
      isError: true,
      content: [{ type: "text" as const, text: error.message || 'Internal API Error' }]
    };
  }
});

let transport: SSEServerTransport;

app.get("/sse", async (req, res) => {
  transport = new SSEServerTransport("/messages", res);
  await server.connect(transport);
});

app.post("/messages", async (req, res) => {
  await transport.handlePostMessage(req, res);
});

const PORT = process.env.MCP_PORT || 3001;
app.listen(PORT, () => {
  console.log(`Polaris MCP Server running on port ${PORT}`);
});
