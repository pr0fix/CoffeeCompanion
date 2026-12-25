import { createContext, useState, useContext, ReactNode, useRef, useEffect } from "react";
import type { AppNotification, NotificationType } from "../types/models";

interface NotificationContextValue {
  notification: AppNotification | null;
  addNotification: (message: string, type?: NotificationType) => void;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);

// Notification context provider
export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notification, setNotification] = useState<AppNotification | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const addNotification = (message: string, type: NotificationType = "info") => {
    clearTimeout(timer.current);
    setNotification({ message, type });
    timer.current = setTimeout(() => setNotification(null), 3000);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <NotificationContext.Provider value={{ notification, addNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("useNotification must be used within NotificationProvider");
  return context;
};
