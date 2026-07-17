import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const AdminContext = createContext(null);

const INITIAL_CONSUMERS = [
  { id: 'CID-001', name: 'Ramesh Kumar', meter: 'MTR-101', power: 340, voltage: 231, risk: 'Low', status: 'Connected', lastUpdated: 'Just now', address: '12, 4th Cross, Indiranagar, Bengaluru', phone: '9876543210', email: 'ramesh@example.com' },
  { id: 'CID-002', name: 'Suresh Patil', meter: 'MTR-102', power: 0, voltage: 0, risk: 'High', status: 'Disconnected', lastUpdated: '10m ago', address: '45, MG Road, Trinity, Bengaluru', phone: '9888877777', email: 'suresh@example.com' },
  { id: 'CID-003', name: 'Ananya Hegde', meter: 'MTR-103', power: 1250, voltage: 228, risk: 'High', status: 'Connected', lastUpdated: 'Just now', address: '78, 2nd Main, Koramangala, Bengaluru', phone: '9777766666', email: 'ananya@example.com' },
  { id: 'CID-004', name: 'Karan Singh', meter: 'MTR-104', power: 120, voltage: 230, risk: 'Low', status: 'Connected', lastUpdated: '1m ago', address: '9, Residency Road, Bengaluru', phone: '9666655555', email: 'karan@example.com' },
  { id: 'CID-005', name: 'Priya Sharma', meter: 'MTR-105', power: 850, voltage: 195, risk: 'Medium', status: 'Connected', lastUpdated: 'Just now', address: '56, Whitefield, Bengaluru', phone: '9555544444', email: 'priya@example.com' },
  { id: 'CID-006', name: 'Amit Verma', meter: 'MTR-106', power: 0, voltage: 230, risk: 'Low', status: 'Connected', lastUpdated: '5m ago', address: '22, Electronic City, Bengaluru', phone: '9444433333', email: 'amit@example.com' },
  { id: 'CID-007', name: 'Deepa Rao', meter: 'MTR-107', power: 2300, voltage: 229, risk: 'High', status: 'Connected', lastUpdated: 'Just now', address: '33, Jayanagar, Bengaluru', phone: '9333322222', email: 'deepa@example.com' },
];

const INITIAL_ALERTS = [
  { id: 1, text: 'Tampering alert: Meter MTR-102 opened or bypassed.', time: '10m ago', priority: 'Critical', status: 'Unresolved', category: 'Theft' },
  { id: 2, text: 'Voltage drop alert: Node MTR-105 detected 195V limit.', time: '15m ago', priority: 'High', status: 'Unresolved', category: 'Alerts' },
  { id: 3, text: 'Abnormal power usage: Node MTR-103 load exceeding 1200W.', time: '30m ago', priority: 'High', status: 'Unresolved', category: 'Theft' },
  { id: 4, text: 'System Report compiled for June 2026.', time: '2h ago', priority: 'Low', status: 'Resolved', category: 'Revenue' },
];

const INITIAL_NOTIFICATIONS = [
  { id: 1, text: 'Relay action: Cutoff signal broadcasted to MTR-102.', time: '10m ago', category: 'Relay Actions', read: false },
  { id: 2, text: 'Tampering detection trigger active for CID-002.', time: '12m ago', category: 'Theft', read: false },
  { id: 3, text: 'Billing target limit warning sent to CID-003.', time: '1h ago', category: 'Alerts', read: true },
  { id: 4, text: 'New consumer meter MTR-107 registered successfully.', time: '1d ago', category: 'Consumers', read: true },
];

export const AdminProvider = ({ children }) => {
  const [consumers, setConsumers] = useState(INITIAL_CONSUMERS);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const addNotification = useCallback((category, text) => {
    const newNotif = {
      id: Date.now(),
      text,
      time: 'Just now',
      category,
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  }, []);

  const addAlert = useCallback((category, text, priority) => {
    const newAlert = {
      id: Date.now(),
      text,
      time: 'Just now',
      priority,
      status: 'Unresolved',
      category,
    };
    setAlerts((prev) => [newAlert, ...prev]);
  }, []);

  // Remotely disconnect electricity relay
  const disconnectPower = useCallback((consumerId) => {
    setConsumers((prev) =>
      prev.map((c) =>
        c.id === consumerId
          ? { ...c, status: 'Disconnected', power: 0, voltage: 0, risk: 'Low', lastUpdated: 'Just now' }
          : c
      )
    );
    const target = consumers.find((c) => c.id === consumerId);
    if (target) {
      addNotification('Relay Actions', `Relay Switch OFF: Cutoff command executed on ${target.meter}.`);
      addAlert('Relay Actions', `Main power disconnected for ${target.name} (${consumerId}).`, 'Critical');
    }
  }, [consumers, addNotification, addAlert]);

  // Remotely reconnect electricity relay
  const reconnectPower = useCallback((consumerId) => {
    setConsumers((prev) =>
      prev.map((c) =>
        c.id === consumerId
          ? { ...c, status: 'Connected', power: 340, voltage: 230, lastUpdated: 'Just now' }
          : c
      )
    );
    const target = consumers.find((c) => c.id === consumerId);
    if (target) {
      addNotification('Relay Actions', `Relay Switch ON: Connection command executed on ${target.meter}.`);
      addAlert('Relay Actions', `Main power reconnected for ${target.name} (${consumerId}).`, 'High');
    }
  }, [consumers, addNotification, addAlert]);

  // Mark suspected safe
  const markSafe = useCallback((consumerId) => {
    setConsumers((prev) =>
      prev.map((c) => (c.id === consumerId ? { ...c, risk: 'Low', lastUpdated: 'Just now' } : c))
    );
    const target = consumers.find((c) => c.id === consumerId);
    if (target) {
      addNotification('Theft', `Audit Safe: Suspicious flag cleared for ${target.name}.`);
    }
  }, [consumers, addNotification]);

  // Send warning warning notification
  const sendWarning = useCallback((consumerId) => {
    const target = consumers.find((c) => c.id === consumerId);
    if (target) {
      addNotification('Alerts', `Warning Sent: Billing load warning broadcasted to ${target.name}.`);
      Swal.fire({
        icon: 'success',
        title: 'Warning Broadcasted',
        text: `Warning notification successfully sent to meter terminal ${target.meter}.`,
        confirmButtonColor: '#2563EB',
      });
    }
  }, [consumers, addNotification]);

  // Schedule physical inspection
  const scheduleInspection = useCallback((consumerId) => {
    const target = consumers.find((c) => c.id === consumerId);
    if (target) {
      addNotification('Consumers', `Inspection Scheduled: Audit team assigned to inspect meter ${target.meter}.`);
      Swal.fire({
        icon: 'success',
        title: 'Inspection Scheduled',
        text: `A field verification ticket has been generated for ${target.name} (${target.meter}).`,
        confirmButtonColor: '#2563EB',
      });
    }
  }, [consumers, addNotification]);

  // Statistics summaries computed live
  const stats = useMemo(() => {
    const total = consumers.length;
    const online = consumers.filter((c) => c.status === 'Connected').length;
    const offline = total - online;
    const suspicious = consumers.filter((c) => c.risk === 'High' || c.risk === 'Medium').length;
    
    return {
      totalConsumers: total,
      onlineMeters: online,
      offlineMeters: offline,
      suspiciousConsumers: suspicious,
      todayRevenue: 48650, // mock revenue sum
      theftCases: consumers.filter((c) => c.risk === 'High' && c.status === 'Connected').length,
    };
  }, [consumers]);

  const value = {
    consumers,
    alerts,
    notifications,
    stats,
    disconnectPower,
    reconnectPower,
    markSafe,
    sendWarning,
    scheduleInspection,
    setAlerts,
    setNotifications,
    setConsumers,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};

export const useAdmin = () => {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used inside AdminProvider');
  return ctx;
};

export default AdminContext;
