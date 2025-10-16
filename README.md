# Proxy OGA

Servidor proxy para evitar bloqueos de firewall al acceder a la API de OGA.

## Endpoint

POST /proxy

## Body
```json
{
  "url": "https://api.example.com/endpoint",
  "method": "POST",
  "headers": {
    "Authorization": "Bearer token"
  },
  "data": "payload"
}
```

## Response
```json
{
  "statusCode": 200,
  "headers": {},
  "data": {}
}
```