import { executeTool } from "./agents/executeTool";
import { tools } from "./agents/toolRegistry";
import { client } from "./llm";

async function main() {
  const messages: any[] = [
    {
      role: "user",
      content: "what is PM of the india",
    },
  ];

  const output: any[] = [];

  for (let i = 0; i < 10; i++) {
    console.log(`\n=== ITERATION ${i + 1} ===`);

    const response = await client.chat.completions.create({
      model: "gemini-2.5-flash",
      messages: messages,
      tools: tools,
    });

    console.log({
      promptTokens: response.usage?.prompt_tokens,
      completionTokens: response.usage?.completion_tokens,
      totalTokens: response.usage?.total_tokens,
    });
    console.log(response);
    
    const message = response.choices[0]!.message;
    if (message.content) {
      output.push(message.content);
    }

    messages.push(message);

    if (!message.tool_calls) {
      console.log("finish reason:", response.choices[0]?.finish_reason);
      console.log(
        "final response",
        output.map((e) => e),
      );
      break;
    }

    for (const toolCall of message.tool_calls) {
      try {
        const results = await executeTool(toolCall);

        messages.push({
          role: "tool",
          tool_call_id: toolCall.id,
          content: String(results),
        });
      } catch (error) {
        messages.push({
          role: "tool",
          tool_call_id: toolCall.id,
          content: JSON.stringify({
            error: String(error),
          }),
        });
      }

      console.log(messages);
    }
  }
}

main();
