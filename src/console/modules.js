// The admin console's four layers and their modules (docs/ADMIN-CONSOLE.md §2).
// This list drives the sidebar. A module with `path` is built: it shows as a link to
// people whose role has its `permission`. A module with `phase` is not built yet and
// shows as a plain, non-clickable row until its phase ships.
//
// Paths are relative to CONSOLE_BASE (./config.js).

export const HOME = { key: 'home', label: 'Home', icon: 'home', path: '' };

export const LAYERS = [
  {
    key: 'core', label: 'Core operations', hint: 'Run the business',
    modules: [
      { key: 'dashboard', label: 'Dashboard', icon: 'chart', path: '/dashboard', permission: 'dashboard.view' },
      { key: 'customers', label: 'Customers', icon: 'users', path: '/customers', permission: 'customers.view' },
      { key: 'payments', label: 'Payments', icon: 'card', path: '/payments', permission: 'payments.view' },
      { key: 'refunds', label: 'Refunds', icon: 'refresh', path: '/refunds', permission: 'refunds.view' },
      { key: 'packages', label: 'Packages', icon: 'package', path: '/packages', permission: 'packages.view' },
      { key: 'subscriptions', label: 'Subscriptions', icon: 'calendar', path: '/subscriptions', permission: 'subscriptions.view' },
      { key: 'access', label: 'Learning access', icon: 'unlock', path: '/access', permission: 'access.view' },
      { key: 'institutes', label: 'Institutes', icon: 'users', path: '/institutes', permission: 'institutes.view' },
    ],
  },
  {
    key: 'learning', label: 'Learning operations', hint: 'Control the typing platform',
    modules: [
      { key: 'courses', label: 'Courses', icon: 'book', path: '/course', permission: 'course.view' },
      { key: 'course-modules', label: 'Modules', icon: 'layers', path: '/course/modules', permission: 'course.view' },
      { key: 'levels', label: 'Levels', icon: 'trend', path: '/course/levels', permission: 'course.view' },
      { key: 'lessons', label: 'Lessons', icon: 'keyboard', path: '/course/lessons', permission: 'course.view' },
      { key: 'exercises', label: 'Exercises', icon: 'target', path: '/course/exercises', permission: 'course.view' },
      { key: 'exam-passages', label: 'Exam passages', icon: 'note', path: '/course/exam-passages', permission: 'exams.view' },
      { key: 'access-rules', label: 'Unlock conditions', icon: 'lock', path: '/unlock', permission: 'unlock.view' },
      { key: 'progress', label: 'Student progress', icon: 'history', path: '/progress', permission: 'progress.view' },
      { key: 'analytics', label: 'Learning analytics', icon: 'chart', path: '/learning-analytics', permission: 'analytics.view' },
    ],
  },
  {
    key: 'growth', label: 'Business growth', hint: 'Sales and retention',
    modules: [
      { key: 'coupons', label: 'Coupons', icon: 'hash', path: '/coupons', permission: 'coupons.view' },
      { key: 'promotions', label: 'Promotions', icon: 'sparkle', path: '/promotions', permission: 'promotions.view' },
      { key: 'emails', label: 'Email campaigns', icon: 'mail', path: '/campaigns', permission: 'emails.view' },
      { key: 'support', label: 'Support', icon: 'inbox', path: '/support', permission: 'support.view' },
      { key: 'notifications', label: 'Notifications', icon: 'send', path: '/notifications', permission: 'notices.view' },
      { key: 'reports', label: 'Business reports', icon: 'receipt', path: '/reports', permission: 'revenue.view' },
    ],
  },
  {
    key: 'infra', label: 'Infrastructure', hint: 'Maintain and protect',
    modules: [
      { key: 'administrators', label: 'Administrators', icon: 'user', path: '/administrators', permission: 'roles.view' },
      { key: 'roles', label: 'Roles and permissions', icon: 'shield', path: '/roles', permission: 'roles.view' },
      { key: 'activity-logs', label: 'Activity logs', icon: 'history', path: '/activity-logs', permission: 'audit.view' },
      { key: 'system-health', label: 'System health', icon: 'bolt', path: '/system-health', permission: 'health.view' },
      { key: 'integrations', label: 'Integrations', icon: 'globe', path: '/integrations', permission: 'integrations.view' },
      { key: 'security', label: 'Security', icon: 'lock', path: '/security', permission: 'security.view' },
      { key: 'settings', label: 'Settings', icon: 'settings', path: '/settings', permission: 'settings.view' },
    ],
  },
];

/** { layer, module } for a module key, or null. */
export function findModule(key) {
  if (key === HOME.key) return { layer: null, module: HOME };
  for (const layer of LAYERS) {
    const module = layer.modules.find((m) => m.key === key);
    if (module) return { layer, module };
  }
  return null;
}
