import asyncio

import urllib3
from v1.greet_pb2 import GreetRequest
from v1.greet_pb2_connect import GreetServiceClient


async def main():
    greet_client = GreetServiceClient("http://localhost:8080", urllib3.PoolManager())

    # Unary responses:
    response = greet_client.greet(GreetRequest(name="Eliza"))
    print(response)


if __name__ == "__main__":
    asyncio.run(main())
