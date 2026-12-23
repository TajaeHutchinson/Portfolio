export type PortfolioMonitorStats = {
  visitors: number;
  notes: number;
};

type MonitorStore = {
  visitors: number;
  notesReceived: number;
  notes: string[];
};

const globalMonitor = globalThis as typeof globalThis & {
  portfolioMonitorStore?: MonitorStore;
};

function getMonitorStore(): MonitorStore {
  if (!globalMonitor.portfolioMonitorStore) {
    globalMonitor.portfolioMonitorStore = {
      visitors: 0,
      notesReceived: 0,
      notes: [],
    };
  }

  return globalMonitor.portfolioMonitorStore;
}

export function readPortfolioMonitorStats(): PortfolioMonitorStats {
  const store = getMonitorStore();
  return { visitors: store.visitors, notes: store.notesReceived };
}

export function recordPortfolioVisit(): PortfolioMonitorStats {
  const store = getMonitorStore();
  store.visitors += 1;
  return readPortfolioMonitorStats();
}

export function recordPortfolioNote(message: string): PortfolioMonitorStats {
  const store = getMonitorStore();
  store.notesReceived += 1;
  if (store.notes.length < 500) {
    store.notes.push(message);
  }
  return readPortfolioMonitorStats();
}
