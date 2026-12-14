import { tool } from "langchain";
import z from "zod";

function getServerStatus({ name }) {
  return { name, status: "running", cpu: "24%" };
}

export const serverStatusTool = tool(getServerStatus, {
  name: "getServerStatus",
  description: "Get the server status and CPU usage by its name",
  schema: z.object({
    name: z.string(),
  }),
});
