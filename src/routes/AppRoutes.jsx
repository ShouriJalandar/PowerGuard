import { Routes, Route, Navigate } from 'react-router-dom';
import PublicRoute    from './PublicRoute';
import ProtectedRoute from './ProtectedRoute';

import Login           from '../pages/Login';
import Signup          from '../pages/Signup';
import ForgotPassword  from '../pages/ForgotPassword';
import OTPVerification from '../pages/OTPVerification';
import ResetPassword   from '../pages/ResetPassword';
import UserDashboard   from '../pages/UserDashboard';
import AdminDashboard  from '../pages/AdminDashboard';
import NotFound        from '../pages/NotFound';

import DashboardLayout from '../components/dashboard/DashboardLayout';
import LiveMonitoring from '../pages/user/LiveMonitoring';
import ConsumptionHistory from '../pages/user/ConsumptionHistory';
import BillPrediction from '../pages/user/BillPrediction';
import AIAssistant from '../pages/user/AIAssistant';
import Alerts from '../pages/user/Alerts';
import Reports from '../pages/user/Reports';
import Profile from '../pages/user/Profile';
import Settings from '../pages/user/Settings';
import HelpSupport from '../pages/user/HelpSupport';
import TermsConditions from '../pages/TermsConditions';
import PrivacyPolicy from '../pages/PrivacyPolicy';

import { AdminProvider } from '../contexts/AdminContext';
import AdminLayout from '../components/admin/AdminLayout';
import ConsumersList from '../pages/admin/ConsumersList';
import LiveMonitoringAdmin from '../pages/admin/LiveMonitoring';
import TheftDetection from '../pages/admin/TheftDetection';
import TheftInvestigation from '../pages/admin/TheftInvestigation';
import AlertsAdmin from '../pages/admin/Alerts';
import Complaints from '../pages/admin/Complaints';
import PowerControl from '../pages/admin/PowerControl';
import ReportsAdmin from '../pages/admin/Reports';
import AnalyticsAdmin from '../pages/admin/Analytics';
import NotificationsAdmin from '../pages/admin/Notifications';
import SettingsAdmin from '../pages/admin/Settings';
import HelpAdmin from '../pages/admin/Help';

const AppRoutes = () => (
  <Routes>
    {/* Root → Login */}
    <Route path="/" element={<Navigate to="/login" replace />} />

    {/* Public (auth) routes */}
    <Route element={<PublicRoute />}>
      <Route path="/login"            element={<Login />}           />
      <Route path="/signup"           element={<Signup />}          />
      <Route path="/forgot-password"  element={<ForgotPassword />}  />
      <Route path="/otp-verification" element={<OTPVerification />} />
      <Route path="/reset-password"   element={<ResetPassword />}   />
    </Route>

    {/* Standalone Legal Pages */}
    <Route path="/terms" element={<TermsConditions />} />
    <Route path="/privacy-policy" element={<PrivacyPolicy />} />

    {/* Protected routes */}
    <Route element={<ProtectedRoute allowedRoles={['user']} />}>
      <Route element={<DashboardLayout />}>
        <Route path="/user/dashboard"           element={<UserDashboard />}  />
        <Route path="/user/live-monitoring"     element={<LiveMonitoring />} />
        <Route path="/user/consumption-history" element={<ConsumptionHistory />} />
        <Route path="/user/bill-prediction"     element={<BillPrediction />} />
        <Route path="/user/ai-assistant"         element={<AIAssistant />} />
        <Route path="/user/alerts"               element={<Alerts />} />
        <Route path="/user/reports"              element={<Reports />} />
        <Route path="/user/profile"              element={<Profile />} />
        <Route path="/user/settings"             element={<Settings />} />
        <Route path="/user/help-support"         element={<HelpSupport />} />
      </Route>
    </Route>

    <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
      <Route element={<AdminProvider><AdminLayout /></AdminProvider>}>
        <Route path="/admin/dashboard"           element={<AdminDashboard />} />
        <Route path="/admin/consumers"           element={<ConsumersList />} />
        <Route path="/admin/live-monitoring"     element={<LiveMonitoringAdmin />} />
        <Route path="/admin/theft-detection"     element={<TheftDetection />} />
        <Route path="/admin/theft-investigation" element={<TheftInvestigation />} />
        <Route path="/admin/alerts"               element={<AlertsAdmin />} />
        <Route path="/admin/complaints"           element={<Complaints />} />
        <Route path="/admin/power-control"       element={<PowerControl />} />
        <Route path="/admin/reports"              element={<ReportsAdmin />} />
        <Route path="/admin/analytics"            element={<AnalyticsAdmin />} />
        <Route path="/admin/notifications"        element={<NotificationsAdmin />} />
        <Route path="/admin/settings"             element={<SettingsAdmin />} />
        <Route path="/admin/help"                 element={<HelpAdmin />} />
      </Route>
    </Route>

    {/* 404 */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
