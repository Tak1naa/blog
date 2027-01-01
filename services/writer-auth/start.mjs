import { authServer } from "./server.mjs";
authServer({
  client_id: process.env.WRITER_CLIENT_ID,
  client_secret: process.env.WRITER_CLIENT_SECRET
}).listen(8792,"127.0.0.1");
