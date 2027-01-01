import type { IconType } from "react-icons";
import {
  TbApiApp,
  TbCloudComputing,
  TbCode,
  TbCreditCard,
  TbDeviceMobileBolt,
  TbPuzzle,
} from "react-icons/tb";
import type { ServiceTitle } from "./services";

export const SERVICE_ICONS: Record<ServiceTitle, IconType> = {
  "Web Platforms & Portals": TbCode,
  "Mobile Field Apps": TbDeviceMobileBolt,
  "API Architecture": TbApiApp,
  "Cloud, DevOps & Reliability": TbCloudComputing,
  "System Integrations": TbPuzzle,
  "Fintech & Payment Automation": TbCreditCard,
};
