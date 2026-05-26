import type { ToolResponse } from "../types";

export async function getCurrentTime(args: any): Promise<ToolResponse> {
  try {
    const response = await fetch(`https://worldtimeapi.org${args.location}`);
    const data = await response.json();

    return {
      success: true,
      data: data,
    };
  } catch (e) {
    return {
      success: false,
      error: String(e),
    };
  }
}
