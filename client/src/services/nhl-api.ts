// import { validateNhlApiDate, validateNhlApiGameId } from '~/utils/validations';

const API_HOST = import.meta.env.VITE_API_HOST ?? window.location.origin;
const NHL_API_SERVICE_PATH = '/nhl-api';

export const apiFetch = async (path = '', options: RequestInit = {}): Promise<Response> => {
  const resourcePath = path.replace(/^\/+/, '');
  const url = new URL(`${NHL_API_SERVICE_PATH}/${resourcePath}`, API_HOST);
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`NHL API service request failed: ${response.status} ${response.statusText}`);
  }
  return response;
};

export const fetchNhlApiRoot = async (): Promise<string> => {
  const response = await apiFetch();
  return response.text();
};

export const fetchNhlApiSchedule = async (date: string, options: RequestInit = {}): Promise<unknown> => {
  const response = await apiFetch(`schedule/${encodeURIComponent(date)}`, options);
  return response.json();
};

export const fetchNhlApiScore = async (date: string = 'now', options: RequestInit = {}): Promise<unknown> => {
  const response = await apiFetch(`score/${encodeURIComponent(date)}`, options);
  return response.json();
};

export const fetchNhlApiPlayByPlay = async (gameId: string, options: RequestInit = {}): Promise<unknown> => {
  const response = await apiFetch(`game/${encodeURIComponent(gameId)}/play-by-play`, options);
  return response.json();
};
