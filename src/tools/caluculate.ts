import type { ToolResponse } from "../types";

export async function calculate({
  expression,
}: {
  expression: string;
}): Promise<ToolResponse> {
  try{
    const results=  eval(expression);

    return{
        success : true,
        data : results
    } 
  }
  catch(e){
    return{
        success : false,
        error :  String(e)
    }
  }
  
}
