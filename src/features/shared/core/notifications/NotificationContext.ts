import { createContext } from 'react';
import type { NotificationAdapter } from '../../domain/interfaces/interfaces';

export const NotificationContext = createContext<NotificationAdapter | null>(null);
