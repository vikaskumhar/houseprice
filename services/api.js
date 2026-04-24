import axios from "axios";
import Constants from "expo-constants";

const configuredBaseUrl = process.env.EXPO_PUBLIC_API_URL?.trim();

function getExpoHost() {
  const hostUri =
    Constants.expoConfig?.hostUri ||
    Constants.manifest2?.extra?.expoGo?.debuggerHost ||
    "";

  return hostUri.split(":")[0];
}

export function getApiBaseUrl() {
  if (configuredBaseUrl) {
    return configuredBaseUrl.replace(/\/+$/, "");
  }

  const expoHost = getExpoHost();
  if (expoHost) {
    return `http://${expoHost}:8000`;
  }

  return "http://127.0.0.1:8000";
}

const API = axios.create({
  baseURL: getApiBaseUrl(),
  timeout: 10000,
});

export async function predictPrice(data) {
  const response = await API.post("/predict", data);
  return response.data;
}
