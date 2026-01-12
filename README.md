# test-acp

ACP test plugin for smoke testing with [Beeceptor Echo API](https://echo.free.beeceptor.com).

## Installation

```bash
acp install mikekelly/test-acp
```

## Configuration

```bash
acp set mikekelly/test-acp:apiKey
acp set mikekelly/test-acp:clientId
```

## Hosts

This plugin handles requests to:
- `echo.free.beeceptor.com`

## Headers Set

- `X-Api-Key` - from apiKey credential
- `X-Client-Id` - from clientId credential

## License

MIT
