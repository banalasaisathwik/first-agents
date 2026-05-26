import { toolMap } from "./toolRegistry";

export async function executeTool(toolCall: any) {
  const toolName = toolCall.function.name;

  const toolFn = toolMap[toolName as keyof typeof toolMap];

  if (!toolFn) {
    return {
      success: false,
      error: `Unknown tool ${toolName}`,
    };
  }

  console.log(toolCall.function);
  
  try {
    const args = JSON.parse(toolCall.function.arguments);
    console.log("args",args);
    

    return await toolFn(args);
  } catch (error) {
    return {
      success: false,
      error: String(error),
    };
  }
}
