import { generateTrafficEntry, generateChartPoint } from "./detector.js";
import { logger } from "../lib/logger.js";

let trafficInterval: ReturnType<typeof setInterval> | null = null;
let chartInterval: ReturnType<typeof setInterval> | null = null;

export function startTrafficSimulation(): void {
  if (trafficInterval) return;

  logger.info("Starting traffic simulation");

  trafficInterval = setInterval(() => {
    try {
      generateTrafficEntry();
    } catch (err) {
      logger.error({ err }, "Error generating traffic entry");
    }
  }, 400);

  chartInterval = setInterval(() => {
    try {
      generateChartPoint();
    } catch (err) {
      logger.error({ err }, "Error generating chart point");
    }
  }, 2000);
}

export function stopTrafficSimulation(): void {
  if (trafficInterval) {
    clearInterval(trafficInterval);
    trafficInterval = null;
  }
  if (chartInterval) {
    clearInterval(chartInterval);
    chartInterval = null;
  }
  logger.info("Traffic simulation stopped");
}
