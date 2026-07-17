// ─── PowerGuard Mock Data ─────────────────────────────────────────────────────
// All mock data for the User Dashboard module.
// Replace individual sections with real API calls when backend is ready.

// ── Dashboard Stat Cards ────────────────────────────────────────────────────────
export const dashboardCards = [
  { id: 1, label: 'Current Power',        value: 850,    unit: 'W',   icon: 'MdElectricBolt',   color: 'from-blue-500 to-blue-600',   trend: '+2.3%', trendUp: true  },
  { id: 2, label: "Today's Energy",       value: 7.86,   unit: 'kWh', icon: 'MdBolt',           color: 'from-emerald-500 to-emerald-600', trend: '-1.2%', trendUp: false },
  { id: 3, label: 'Est. Monthly Bill',    value: 2650,   unit: '₹',   icon: 'MdCurrencyRupee',  color: 'from-amber-500 to-orange-500',    trend: '+5.1%', trendUp: true  },
  { id: 4, label: 'Current Voltage',      value: 229,    unit: 'V',   icon: 'MdSpeed',          color: 'from-violet-500 to-purple-600',   trend: 'Stable', trendUp: null },
  { id: 5, label: 'Connection Status',    value: 'Normal', unit: '',  icon: 'MdWifi',           color: 'from-green-500 to-green-600',     trend: 'Active', trendUp: null },
];

// ── Live Monitoring Time-Series ─────────────────────────────────────────────────
const generateTimeSeries = (points, baseValue, variance) => {
  const now = new Date();
  return Array.from({ length: points }, (_, i) => {
    const time = new Date(now - (points - i) * 2000);
    return {
      time: time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      value: Math.round((baseValue + (Math.random() - 0.5) * variance) * 100) / 100,
    };
  });
};

export const generateLiveData = () => ({
  voltage: generateTimeSeries(20, 230, 10),
  current: generateTimeSeries(20, 3.7, 1.5),
  power:   generateTimeSeries(20, 850, 200),
});

export const getNewLivePoint = () => {
  const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  return {
    time: now,
    voltage: Math.round((230 + (Math.random() - 0.5) * 10) * 100) / 100,
    current: Math.round((3.7 + (Math.random() - 0.5) * 1.5) * 100) / 100,
    power:   Math.round((850 + (Math.random() - 0.5) * 200) * 100) / 100,
  };
};

// ── Today's Consumption (Bar Chart) ─────────────────────────────────────────────
export const consumptionData = {
  today: {
    labels: ['12AM','2AM','4AM','6AM','8AM','10AM','12PM','2PM','4PM','6PM','8PM','10PM'],
    data:   [0.2,0.15,0.1,0.3,0.8,1.2,1.5,1.8,1.6,1.9,1.4,0.8],
  },
  yesterday: {
    labels: ['12AM','2AM','4AM','6AM','8AM','10AM','12PM','2PM','4PM','6PM','8PM','10PM'],
    data:   [0.3,0.2,0.15,0.4,0.9,1.1,1.4,1.7,1.5,1.8,1.3,0.7],
  },
  week: {
    labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    data:   [6.5,7.2,7.8,6.9,8.1,9.2,7.5],
  },
  month: {
    labels: ['Week 1','Week 2','Week 3','Week 4'],
    data:   [48.5,52.3,49.8,55.1],
  },
};

// ── Consumption by Time of Day (Pie Chart) ──────────────────────────────────────
export const consumptionByTime = {
  labels: ['Morning (6AM-12PM)', 'Afternoon (12PM-6PM)', 'Evening (6PM-10PM)', 'Night (10PM-6AM)'],
  data:   [28, 35, 25, 12],
  colors: ['#3B82F6', '#F59E0B', '#8B5CF6', '#1E293B'],
};

// ── Recent Alerts ───────────────────────────────────────────────────────────────
export const initialAlerts = [
  { id: 1, type: 'danger',  title: 'High Power Usage',         message: 'Power consumption exceeded 1500W threshold at 2:30 PM.',          time: '2 hours ago', read: false, icon: 'MdWarning'       },
  { id: 2, type: 'warning', title: 'Voltage Fluctuation',      message: 'Voltage dropped to 195V for 3 seconds at 1:15 PM.',                time: '3 hours ago', read: false, icon: 'MdFlashOn'       },
  { id: 3, type: 'info',    title: 'Bill Prediction Updated',  message: 'Your estimated monthly bill has been updated to ₹2,650.',           time: '5 hours ago', read: true,  icon: 'MdCurrencyRupee' },
  { id: 4, type: 'success', title: 'System Normal',            message: 'All parameters are within normal range. System operating smoothly.', time: '6 hours ago', read: true,  icon: 'MdCheckCircle'   },
  { id: 5, type: 'danger',  title: 'Unusual Activity Detected',message: 'Abnormal current spike detected on meter MTR-001.',                 time: '1 day ago',   read: false, icon: 'MdGppBad'        },
  { id: 6, type: 'warning', title: 'Scheduled Maintenance',    message: 'System maintenance scheduled for Sunday 2:00 AM - 4:00 AM.',        time: '1 day ago',   read: true,  icon: 'MdBuild'         },
  { id: 7, type: 'info',    title: 'Firmware Update Available', message: 'New meter firmware v2.1.3 is available for installation.',           time: '2 days ago',  read: true,  icon: 'MdSystemUpdate'  },
  { id: 8, type: 'success', title: 'Monthly Report Ready',     message: 'Your June 2026 consumption report is ready for download.',           time: '3 days ago',  read: true,  icon: 'MdDescription'   },
];

// ── Bill Prediction ─────────────────────────────────────────────────────────────
export const billPrediction = {
  currentBill:   2650,
  predictedBill: 2890,
  percentChange: 9.1,
  trend: [2100, 2250, 2400, 2380, 2550, 2650, 2890],
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
};

// ── AI Insights ─────────────────────────────────────────────────────────────────
export const aiInsights = [
  { id: 1, text: '⚡ Your electricity usage increased by 12% compared to last month. Consider reducing AC runtime.',  type: 'warning' },
  { id: 2, text: '💡 Reduce AC usage during peak hours (2PM-6PM) to save approximately ₹300/month.',                  type: 'tip'     },
  { id: 3, text: '🕐 Avoid peak hour usage (6PM-10PM) when tariff rates are highest. Shift heavy loads to off-peak.', type: 'tip'     },
  { id: 4, text: '✅ Your power factor is excellent at 0.95. This helps reduce energy losses.',                        type: 'success' },
  { id: 5, text: '📊 Compared to similar households, your consumption is 8% lower. Great job!',                        type: 'success' },
  { id: 6, text: '🔌 Your refrigerator accounts for 35% of total consumption. Consider upgrading to a 5-star rated model.', type: 'warning' },
];

// ── Weekly Comparison ───────────────────────────────────────────────────────────
export const weeklyComparison = {
  thisWeek:  [6.5, 7.2, 7.8, 6.9, 8.1, 9.2, 7.5],
  lastWeek:  [7.1, 6.8, 8.2, 7.5, 7.9, 8.8, 7.0],
  labels:    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
};

// ── Peak Usage ──────────────────────────────────────────────────────────────────
export const peakUsage = {
  time: '2:30 PM - 4:00 PM',
  value: 1520,
  unit: 'W',
  date: 'Today',
};

// ── Monthly Target ──────────────────────────────────────────────────────────────
export const monthlyTarget = {
  target: 250,
  consumed: 186,
  unit: 'kWh',
  daysRemaining: 12,
};

// ── Consumption History (Table) ─────────────────────────────────────────────────
export const consumptionHistory = Array.from({ length: 60 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - i);
  const units = Math.round((5 + Math.random() * 10) * 100) / 100;
  const rate = 7.5;
  return {
    id: i + 1,
    date: date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    dateObj: date,
    units: units,
    cost: Math.round(units * rate * 100) / 100,
    avgVoltage: Math.round((225 + Math.random() * 10) * 10) / 10,
    peakPower: Math.round(800 + Math.random() * 700),
    status: Math.random() > 0.15 ? 'Normal' : Math.random() > 0.5 ? 'High Usage' : 'Anomaly',
  };
});

// ── Reports ─────────────────────────────────────────────────────────────────────
export const reports = [
  { id: 1, name: 'Monthly Consumption Report - June 2026',   type: 'Monthly',  date: '01 Jul 2026', size: '2.4 MB', status: 'Ready'      },
  { id: 2, name: 'Monthly Consumption Report - May 2026',    type: 'Monthly',  date: '01 Jun 2026', size: '2.1 MB', status: 'Ready'      },
  { id: 3, name: 'Quarterly Report - Q2 2026',               type: 'Quarterly',date: '01 Jul 2026', size: '5.8 MB', status: 'Ready'      },
  { id: 4, name: 'Monthly Consumption Report - April 2026',  type: 'Monthly',  date: '01 May 2026', size: '2.3 MB', status: 'Ready'      },
  { id: 5, name: 'Annual Report - 2025',                     type: 'Annual',   date: '15 Jan 2026', size: '12.1 MB',status: 'Ready'      },
  { id: 6, name: 'Monthly Consumption Report - March 2026',  type: 'Monthly',  date: '01 Apr 2026', size: '2.0 MB', status: 'Ready'      },
  { id: 7, name: 'Anomaly Detection Report',                 type: 'Special',  date: '15 Jun 2026', size: '1.5 MB', status: 'Ready'      },
  { id: 8, name: 'Quarterly Report - Q1 2026',               type: 'Quarterly',date: '01 Apr 2026', size: '5.2 MB', status: 'Ready'      },
];

// ── Profile Data ────────────────────────────────────────────────────────────────
export const defaultProfile = {
  name: 'John Doe',
  email: 'user@powerguard.com',
  phone: '+91 9876543210',
  consumerId: 'CID-001',
  meterNumber: 'MTR-001',
  address: '42, MG Road, Sector 15, Bengaluru, Karnataka 560001',
  avatar: null,
};

// ── FAQ Data ────────────────────────────────────────────────────────────────────
export const faqData = [
  { id: 1, q: 'How does PowerGuard monitor my electricity usage?',       a: 'PowerGuard uses IoT-enabled smart meters to collect real-time data on your electricity consumption, voltage, current, and power factor. This data is transmitted securely to our platform for analysis and visualization.' },
  { id: 2, q: 'What should I do if I see a high power usage alert?',     a: 'Check your high-consumption appliances like air conditioners, heaters, or geysers. If the alert persists with no heavy appliance running, it could indicate a wiring issue or theft. Contact support immediately.' },
  { id: 3, q: 'How accurate are the bill predictions?',                  a: 'Our AI-powered bill predictions are typically accurate within ±5% based on your historical consumption patterns, current usage trends, and applicable tariff rates.' },
  { id: 4, q: 'Can I export my consumption data?',                       a: 'Yes! You can export your data in PDF, Excel, or CSV formats from the Reports section. Data is available for the entire monitoring period.' },
  { id: 5, q: 'How does the theft detection system work?',               a: 'PowerGuard compares the expected power consumption pattern with actual readings. Any significant deviation triggers an anomaly alert. The system uses machine learning algorithms trained on known theft patterns.' },
  { id: 6, q: 'Is my data secure?',                                      a: 'Absolutely. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We follow industry-standard security practices and comply with data protection regulations.' },
  { id: 7, q: 'How do I change my password?',                            a: 'Go to Settings > Change Password. You will need to enter your current password and then set a new one that meets our security requirements.' },
  { id: 8, q: 'What happens if my meter goes offline?',                  a: 'If the meter loses connectivity, the system stores data locally and syncs it when the connection is restored. You will receive an alert about the connection status change.' },
];

// ── AI Assistant Mock Responses ─────────────────────────────────────────────────
export const aiSuggestedQuestions = [
  'Why is my bill high this month?',
  'Compare this month vs last month',
  'Predict my next month bill',
  'How can I reduce my consumption?',
  'What are peak usage hours?',
  'Show me energy saving tips',
];

export const aiResponses = {
  'Why is my bill high this month?': "Based on my analysis, your bill is higher this month primarily due to:\n\n📊 **Key Findings:**\n- AC usage increased by **35%** (likely due to summer heat)\n- Evening consumption (6PM-10PM) is **18% higher** than usual\n- Your geyser ran for an average of **45 min/day** vs **30 min/day** last month\n\n💡 **Recommendations:**\n- Set AC temperature to 24°C instead of 20°C (saves ~₹400/month)\n- Use a timer for the geyser\n- Shift washing machine usage to off-peak hours",
  'Compare this month vs last month': "📊 **Monthly Comparison: June vs May 2026**\n\n| Metric | May | June | Change |\n|--------|-----|------|--------|\n| Total Units | 235 kWh | 264 kWh | +12.3% |\n| Avg Daily | 7.6 kWh | 8.8 kWh | +15.8% |\n| Peak Power | 1,420W | 1,520W | +7.0% |\n| Bill Amount | ₹2,380 | ₹2,650 | +11.3% |\n\n⚡ The increase is primarily driven by higher AC and cooling usage during the summer months.",
  'Predict my next month bill': "🔮 **Bill Prediction for July 2026**\n\nBased on your current consumption patterns and seasonal trends:\n\n- **Predicted Bill:** ₹2,890\n- **Confidence Level:** 92%\n- **Expected Change:** +9.1% from current month\n\n📈 **Factors:**\n- Continued summer heat (expected +5% cooling load)\n- Historical July data shows peak consumption\n- Current daily average: 8.8 kWh\n\n💡 **To reduce:** Maintain AC at 24°C and use fans to save up to ₹350.",
  'How can I reduce my consumption?': "Here are personalized energy-saving tips based on your usage pattern:\n\n1. 🌡️ **AC Optimization** — Set to 24°C with a fan. Saves ~₹400/month\n2. ⏰ **Off-Peak Usage** — Run washing machine & dishwasher before 2PM or after 10PM\n3. 💡 **LED Lighting** — Replace any remaining CFL/incandescent bulbs. Saves ~₹100/month\n4. 🔌 **Standby Power** — Unplug chargers & appliances when not in use. Saves ~₹80/month\n5. 🚿 **Geyser Timer** — Set a 20-min timer instead of leaving it on. Saves ~₹200/month\n\n**Estimated Monthly Savings: ₹780 - ₹1,100**",
  'What are peak usage hours?': "⏰ **Your Peak Usage Analysis:**\n\n- **Highest Usage:** 2:00 PM - 4:00 PM (avg 1,520W)\n- **Second Peak:** 7:00 PM - 9:00 PM (avg 1,280W)\n- **Lowest Usage:** 2:00 AM - 5:00 AM (avg 180W)\n\n📊 **Time Distribution:**\n- Morning (6AM-12PM): 28%\n- Afternoon (12PM-6PM): 35%\n- Evening (6PM-10PM): 25%\n- Night (10PM-6AM): 12%\n\n💡 **Tip:** Tariff rates are highest during 6PM-10PM. Shifting 20% of evening load to morning can save ~₹200/month.",
  'Show me energy saving tips': "💡 **Top Energy Saving Tips for Your Home:**\n\n**Quick Wins (No Cost):**\n- Set AC to 24°C (each degree lower = 6% more energy)\n- Unplug devices on standby\n- Use natural light during daytime\n- Clean AC filters monthly\n\n**Smart Investments:**\n- Install a smart power strip (₹800-1,500)\n- Upgrade to 5-star rated appliances\n- Add window tinting to reduce solar heat\n- Install LED lighting throughout\n\n**Behavioral Changes:**\n- Run heavy appliances during off-peak hours\n- Use cold water for washing clothes\n- Air-dry clothes instead of using dryer\n- Cook with lids on pots (30% less energy)\n\n**Estimated Annual Savings: ₹8,000 - ₹15,000**",
};

export const defaultAiResponse = "I understand your question. Based on your PowerGuard data, here's what I can tell you:\n\n📊 Your current consumption is **8.8 kWh/day** which is within the expected range for your household size.\n\n💡 For more specific insights, try asking about:\n- Bill predictions\n- Usage comparisons\n- Energy saving tips\n- Peak usage hours\n\nI'm here to help you optimize your energy usage! ⚡";

// ── Device Status (Live Monitoring Page) ────────────────────────────────────────
export const deviceStatus = [
  { id: 1, name: 'Smart Meter',    model: 'PG-SM-2000',  status: 'Online',  lastSync: '2 sec ago',  firmware: 'v2.1.3', signal: 95 },
  { id: 2, name: 'Current Sensor', model: 'PG-CS-100A',  status: 'Online',  lastSync: '2 sec ago',  firmware: 'v1.4.0', signal: 92 },
  { id: 3, name: 'Voltage Monitor',model: 'PG-VM-500',   status: 'Online',  lastSync: '2 sec ago',  firmware: 'v1.2.1', signal: 88 },
  { id: 4, name: 'Gateway',        model: 'PG-GW-PRO',   status: 'Online',  lastSync: '5 sec ago',  firmware: 'v3.0.2', signal: 97 },
];
