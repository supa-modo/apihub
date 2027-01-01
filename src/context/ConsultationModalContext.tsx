import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { ServiceTitle } from "@/data/services";

type ConsultationModalContextValue = {
  isOpen: boolean;
  /** Service to preselect in the form, or "" for none */
  initialService: ServiceTitle | "";
  openModal: (service?: ServiceTitle) => void;
  closeModal: () => void;
};

const ConsultationModalContext =
  createContext<ConsultationModalContextValue | null>(null);

export const ConsultationModalProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [initialService, setInitialService] = useState<ServiceTitle | "">("");

  const openModal = useCallback((service?: ServiceTitle) => {
    setInitialService(service ?? "");
    setIsOpen(true);
  }, []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, initialService, openModal, closeModal }),
    [isOpen, initialService, openModal, closeModal],
  );

  return (
    <ConsultationModalContext.Provider value={value}>
      {children}
    </ConsultationModalContext.Provider>
  );
};

export function useConsultationModal(): ConsultationModalContextValue {
  const ctx = useContext(ConsultationModalContext);
  if (!ctx) {
    throw new Error(
      "useConsultationModal must be used within ConsultationModalProvider",
    );
  }
  return ctx;
}
