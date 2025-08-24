import { createClient } from "@connectrpc/connect";
import { createConnectTransport } from "@connectrpc/connect-node";
import * as greet_pb from "./gen/v1/greet_pb";

const transport = createConnectTransport({
  baseUrl: "http://127.0.0.1:8080",
  httpVersion: "2",
});

async function main() {
  const client = createClient(greet_pb.GreetService, transport);
  const res = await client.greet({ name: "John" });
  console.log(res);
}
void main();
