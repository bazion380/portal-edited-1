import React, { useState } from 'react';
import { StudentDashboard } from './StudentDashboard';
import { StudentCourses } from './StudentCourses';
import { StudentTimetable } from './StudentTimetable';
import { StudentGrades } from './StudentGrades';
import { StudentFees } from './StudentFees';
import { StudentRegistration } from './StudentRegistration';
import { StudentCampusServices } from './StudentCampusServices';
import { StudentSupport } from './StudentSupport';
import { StudentProfile } from './StudentProfile';
import { useStudents } from '../../hooks/api/useStudents';
import { useAuthStore } from '../../store/useAuthStore';
import { 
  LayoutDashboard, 
  BookOpen, 
  Calendar, 
  Award, 
  CreditCard, 
  PlusCircle, 
  Building2, 
  HelpCircle, 
  User,
  Users,
  ShieldAlert,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  BookMarked,
  Headphones,
  Sparkles,
  MapPin,
  GraduationCap,
  PanelLeftClose,
  PanelLeft
} from 'lucide-react';

export const StudentPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const { data: students = [] } = useStudents();
  const { activeStudentId, setActiveStudentId } = useAuthStore();

  const currentStudent = students.find(s => s.id === activeStudentId) || students[0];

  const navigationGroups = [
    {
      groupTitle: 'ACADEMIC CORE',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'courses', label: 'My Courses', icon: BookOpen, badge: '5 Enrolled' },
        { id: 'timetable', label: 'Timetable & Schedule', icon: Calendar },
        { id: 'grades', label: 'Grades & Transcript', icon: Award },
      ]
    },
    {
      groupTitle: 'FINANCE & REGISTRATION',
      items: [
        { id: 'registration', label: 'Course Registration', icon: PlusCircle },
        { id: 'fees', label: 'Fees & Financials', icon: CreditCard, badge: currentStudent?.financialHold ? 'HOLD' : 'OK' },
      ]
    },
    {
      groupTitle: 'CAMPUS & SUPPORT',
      items: [
        { id: 'campus_services', label: 'Campus Services', icon: Building2 },
        { id: 'support', label: 'Advising & Support', icon: HelpCircle },
        { id: 'profile', label: 'Profile & Digital ID', icon: User },
      ]
    }
  ];

  // Flattened array for mobile horizontal tabs
  const allNavItems = navigationGroups.flatMap(g => g.items);

  // Quick Access Resource Links
  const quickAccessLinks = [
    { label: 'E-Library & Journals', icon: BookMarked, url: '#', external: true },
    { label: 'Book Advising Session', icon: Headphones, url: '#', tab: 'support' },
    { label: 'Campus Interactive Map', icon: MapPin, url: '#', tab: 'campus_services' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      
      {/* Active Student Profile Persona Switcher Bar */}
      <div className="bg-slate-950/95 border-b border-indigo-500/20 px-3 sm:px-6 py-2 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-slate-300 sticky top-16 z-30 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2">
          <div className="p-1 rounded bg-indigo-500/20 text-indigo-400 shrink-0">
            <Users className="w-3.5 h-3.5" />
          </div>
          <span className="font-semibold text-slate-200 hidden xs:inline">Active Student Persona:</span>
          {currentStudent && (
            <div className="flex items-center space-x-2 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 shrink-0">
              <img
                src={currentStudent.avatarUrl}
                alt={currentStudent.firstName}
                className="w-4.5 h-4.5 rounded-full object-cover ring-1 ring-indigo-500/50"
              />
              <span className="font-bold text-white text-xs">{currentStudent.firstName} {currentStudent.lastName}</span>
              <span className="font-mono text-[10px] text-indigo-300 hidden sm:inline">({currentStudent.studentUid || currentStudent.studentNumber})</span>
              {currentStudent.financialHold ? (
                <span className="px-1.5 py-0.5 text-[9px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded flex items-center space-x-1">
                  <ShieldAlert className="w-2.5 h-2.5" />
                  <span>Financial Hold</span>
                </span>
              ) : (
                <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded flex items-center space-x-1">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  <span>Account Cleared</span>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Student Dropdown Selector & Collapse Toggle */}
        <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex items-center space-x-2">
            <label className="text-slate-400 font-medium text-[11px] shrink-0">Switch Persona:</label>
            <select
              value={currentStudent?.id || ''}
              onChange={(e) => setActiveStudentId(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-white rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-indigo-500 font-medium max-w-[180px] sm:max-w-xs truncate"
            >
              {students.map(s => (
                <option key={s.id} value={s.id}>
                  {s.firstName} {s.lastName} ({s.studentUid || s.studentNumber})
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden md:flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs transition"
            title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {sidebarCollapsed ? <PanelLeft className="w-3.5 h-3.5 text-indigo-400" /> : <PanelLeftClose className="w-3.5 h-3.5 text-slate-400" />}
            <span className="text-[11px] font-medium hidden xl:inline">{sidebarCollapsed ? 'Expand Menu' : 'Compact Menu'}</span>
          </button>
        </div>
      </div>

      {/* MOBILE ONLY Navigation Bar (Hidden on desktop md:hidden so no duplicate menu exists) */}
      <div className="md:hidden bg-slate-900/90 border-b border-slate-800 sticky top-[105px] z-20 backdrop-blur-md">
        <div className="px-2 py-2">
          <div className="flex space-x-1.5 overflow-x-auto py-1 scrollbar-none touch-pan-x">
            {allNavItems.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Layout Container with Sidebar for Desktop */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        
        {/* DESKTOP SIDEBAR NAVIGATION (Hidden on mobile md:flex) */}
        <aside className={`hidden md:flex flex-col border-r border-slate-800/80 bg-slate-900/50 shrink-0 transition-all duration-300 ${
          sidebarCollapsed ? 'w-16 p-2' : 'w-64 p-4'
        }`}>
          
          {/* Mini Student Card inside Sidebar */}
          {!sidebarCollapsed && currentStudent && (
            <div className="p-3.5 mb-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-md">
              <div className="flex items-center space-x-3">
                <img
                  src={currentStudent.avatarUrl}
                  alt={currentStudent.firstName}
                  className="w-10 h-10 rounded-xl object-cover ring-2 ring-indigo-500/40"
                />
                <div className="overflow-hidden">
                  <h3 className="font-bold text-white text-xs truncate">{currentStudent.firstName} {currentStudent.lastName}</h3>
                  <p className="text-[10px] text-slate-400 truncate">{currentStudent.program}</p>
                  <div className="flex items-center space-x-1.5 mt-0.5">
                    <span className="text-[9px] font-mono font-bold text-indigo-400">Level {currentStudent.yearLevel || 1}00</span>
                    <span className="text-[9px] text-slate-500">•</span>
                    <span className="text-[9px] font-bold text-emerald-400">GPA {currentStudent.gpa || '3.75'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Categorized Navigation Menu */}
          <div className="space-y-6 flex-1">
            {navigationGroups.map((group, gIdx) => (
              <div key={gIdx}>
                {!sidebarCollapsed && (
                  <p className="px-3 text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">
                    {group.groupTitle}
                  </p>
                )}

                <div className="space-y-1">
                  {group.items.map(item => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;

                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        title={sidebarCollapsed ? item.label : undefined}
                        className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center p-2.5' : 'justify-between px-3 py-2.5'} rounded-xl text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                            : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5 truncate">
                          <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                          {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                        </div>

                        {!sidebarCollapsed && item.badge && (
                          <span className={`px-1.5 py-0.5 text-[9px] font-bold rounded ${
                            isActive
                              ? 'bg-indigo-700 text-white'
                              : item.badge === 'HOLD'
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                              : 'bg-slate-800 text-slate-400'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Quick Access Portal Links */}
            {!sidebarCollapsed && (
              <div className="pt-4 border-t border-slate-800/80">
                <div className="px-3 flex items-center justify-between mb-2">
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider flex items-center space-x-1">
                    <Sparkles className="w-3 h-3 text-indigo-400" />
                    <span>Quick Resources</span>
                  </p>
                </div>

                <div className="space-y-1">
                  {quickAccessLinks.map((link, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        if (link.tab) setActiveTab(link.tab);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-indigo-300 hover:bg-slate-800/60 transition group text-left"
                    >
                      <div className="flex items-center space-x-2.5 truncate">
                        <link.icon className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 shrink-0" />
                        <span className="truncate text-[11px]">{link.label}</span>
                      </div>
                      {link.external ? (
                        <ExternalLink className="w-3 h-3 text-slate-600 group-hover:text-slate-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-slate-400 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Footer Badge */}
          {!sidebarCollapsed && (
            <div className="pt-4 border-t border-slate-800/80 text-[10px] text-slate-500 flex items-center justify-between px-2 mt-auto">
              <span className="flex items-center space-x-1">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                <span>BMI SIS Student Portal</span>
              </span>
              <span className="font-mono text-slate-600">v2.4</span>
            </div>
          )}

        </aside>

        {/* MAIN CONTENT VIEWPORT AREA */}
        <main className="flex-1 p-3 sm:p-6 lg:p-8 overflow-y-auto">
          {activeTab === 'dashboard' && <StudentDashboard onNavigateTab={setActiveTab} />}
          {activeTab === 'courses' && <StudentCourses />}
          {activeTab === 'timetable' && <StudentTimetable />}
          {activeTab === 'grades' && <StudentGrades />}
          {activeTab === 'fees' && <StudentFees />}
          {activeTab === 'registration' && <StudentRegistration />}
          {activeTab === 'campus_services' && <StudentCampusServices />}
          {activeTab === 'support' && <StudentSupport />}
          {activeTab === 'profile' && <StudentProfile />}
        </main>

      </div>

    </div>
  );
};

