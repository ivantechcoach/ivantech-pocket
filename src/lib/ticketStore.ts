/** Local ticket persistence (AsyncStorage). No server DB in the MVP. */
import AsyncStorage from '@react-native-async-storage/async-storage';

import { isTicket, type Ticket } from './ticket';

const KEY = 'ivantechpocket.tickets.v1';

export async function loadTickets(): Promise<Ticket[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isTicket).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return [];
  }
}

export async function saveTicket(ticket: Ticket): Promise<Ticket[]> {
  const tickets = [ticket, ...(await loadTickets())];
  await AsyncStorage.setItem(KEY, JSON.stringify(tickets));
  return tickets;
}

export async function deleteTicket(id: string): Promise<Ticket[]> {
  const tickets = (await loadTickets()).filter((t) => t.id !== id);
  await AsyncStorage.setItem(KEY, JSON.stringify(tickets));
  return tickets;
}
