import { start } from "./server";

const { port } = start()
console.log(`Server is running on http://localhost:${port}`)
