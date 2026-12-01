import type { ReactNode } from 'react';
import { NotificationContext } from './NotificationContext';
import { SonnerNotificationProvider } from '../../infrastructure/providers/SonnerNotificationProvider';

const adapter = new SonnerNotificationProvider();

type Props = {
    children: ReactNode;
    container?: ReactNode;
};

export function NotificationProvider({ children, container }: Props) {
    return (
        <NotificationContext.Provider value={adapter}>
            {container}
            {children}
        </NotificationContext.Provider>
    );
}
