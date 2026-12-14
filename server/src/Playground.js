import { model } from "./Model.js";
import { serverStatusTool } from "./tools.js";

// const reply = await model.invoke("how dare you");

const modelWithTools = model.bindTools([serverStatusTool]);
const reply = await modelWithTools.invoke("Is my secret running");
console.log(reply.text);
console.log(reply.tool_calls);
