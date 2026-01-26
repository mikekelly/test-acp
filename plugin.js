export default {
  name: "test-gap",
  match: ["echo.free.beeceptor.com"],

  credentialSchema: {
    fields: [
      { name: "apiKey", label: "API Key", type: "password", required: true },
      { name: "clientId", label: "Client ID", type: "text", required: true }
    ]
  },

  transform(request, credentials) {
    request.headers["X-Api-Key"] = credentials.apiKey;
    request.headers["X-Client-Id"] = credentials.clientId;
    return request;
  }
};
