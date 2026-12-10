// src/api/signalrClient.js
import * as signalR from '@microsoft/signalr';

const API_ORIGIN = (
'https://localhost:7154/api'
).replace(/\/api\/?$/, '');

export function createHubConnection(hubPath = '/products-hub') {
  const normalizedPath = hubPath.startsWith('/') ? hubPath : `/${hubPath}`;

  return new signalR.HubConnectionBuilder()
    .withUrl(`${API_ORIGIN}${normalizedPath}`, {
      accessTokenFactory: () => localStorage.getItem('accessToken') || '',
    })
    .withAutomaticReconnect([0, 2000, 5000, 10000])
    .configureLogging(signalR.LogLevel.Information)
    .build();
}