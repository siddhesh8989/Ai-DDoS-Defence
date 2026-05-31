export type TrafficStatus = "safe" | "suspicious" | "attack";
export type AlertSeverity = "low" | "medium" | "high" | "critical";

export interface TrafficLog {
  id: string;
  timestamp: string;
  ip: string;
  requestRate: number;
  packetSize: number;
  protocol: string;
  status: TrafficStatus;
  confidence: number;
  isBlocked: boolean;
}

export interface Alert {
  id: string;
  timestamp: string;
  ip: string;
  type: string;
  severity: AlertSeverity;
  message: string;
  confidence: number;
}

export interface BlockedIP {
  ip: string;
  blockedAt: string;
  reason: string;
  attackCount: number;
}

export interface TrafficStats {
  totalTraffic: number;
  totalAttacks: number;
  blockedIPs: number;
  normalTraffic: number;
  suspiciousTraffic: number;
  attackRate: number;
  modelAccuracy: number;
  isSimulatingAttack: boolean;
}

export interface ChartDataPoint {
  timestamp: string;
  normal: number;
  attacks: number;
  suspicious: number;
}

export interface IPDistribution {
  ip: string;
  count: number;
  status: TrafficStatus;
}

export interface ModelInfo {
  name: string;
  version: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  isoForestScore: number;
  xgboostScore: number;
  trainedOn: number;
  features: string[];
}
