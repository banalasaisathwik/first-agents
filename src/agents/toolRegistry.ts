import { calculate } from "../tools/caluculate";
import { getCurrentTime } from "../tools/getCurrentTime";
import { searchWikipedia } from "../tools/wikipedia";

export const tools = [
  {
    type: "function" as const,
    function: {
      name: "get__current_time",
      description: "it gives the current time using new Date",
      parameters: {
        type: "object",
        properties: {
          location: {
            type: "string",
            description: "time of city or state",
          },
        },
        required: ["location"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "calculate",
      description: "calculate a math expression",
      parameters: {
        type: "object",
        properties: {
          expression: {
            type: "string",
          },
        },
        required: ["expression"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "search_wikipedia",
      description: "get's summary from wikipedia",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description : "query you wanted to ask wikipedia"
          },
        },
        required: ["query"],
      },
    },
  }
];

export const toolMap = {
  get__current_time: getCurrentTime,
  calculate: calculate,
  search_wikipedia : searchWikipedia
};
