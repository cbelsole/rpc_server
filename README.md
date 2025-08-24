# rpc_server

This is an rpc server written with rpcconnect. This is a demo repo to demonstrate generating a server and client for multiple different languages.

# Install

1. Go
2. Python 1.12 (uv)
3. Node

# Run locally

## Generate client/server

`./generate.sh`

## Start server

`go run ./cmd-go/server/main.go`

## Start Client

1. `cd rpc-server-go && go run client/main.go`
2. `npm run client`
3. `cd rpc-server-py && uv run client.py`
