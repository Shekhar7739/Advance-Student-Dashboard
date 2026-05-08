import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import AiAssistant from './components/widgets/AiAssistant';
import PomodoroTimer from './components/widgets/PomodoroTimer';

// Lazy-loaded pages for performance
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Courses = lazy(() => import('./pages/Courses'));
const Assignments = lazy(() => import('./pages/Assignments'));
const Attendance = lazy(() => import('./pages/Attendance'));
const Performance = lazy(() => import('./pages/Performance'));
const Schedule = lazy(() => import('./pages/Schedule'));
const Messages = lazy(() => import('./pages/Messages'));
const Notifications = lazy(() => import('./pages/Notifications'));
const Settings = lazy(() => import('./pages/Settings'));
const Profile = lazy(() => import('./pages/Profile'));

// Skeleton loader for lazy-loaded pages
const PageLoader = () => (
  <div className="space-y-6 animate-pulse">
    <div className="h-8 w-48 bg-white/5 rounded-xl" />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-32 bg-white/5 rounded-2xl" />
      ))}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="h-72 bg-white/5 rounded-2xl" />
      <div className="h-72 bg-white/5 rounded-2xl" />
    </div>
  </div>
);

function App() {
  return (
    <>
      <MainLayout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/performance" element={<Performance />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </Suspense>
      </MainLayout>

      {/* Floating Widgets */}
      <AiAssistant />
      <PomodoroTimer />
    </>
  );
}

export default App;
