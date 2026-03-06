/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  RefreshCw, 
  Settings, 
  ArrowLeft, 
  Bluetooth, 
  Search, 
  Plus, 
  CheckCircle2, 
  AlertTriangle, 
  Mic, 
  Camera, 
  ChevronRight,
  Layers,
  Navigation,
  Smartphone,
  Check,
  X,
  Save,
  TreePine,
  Ruler,
  Stethoscope,
  Info,
  History,
  BatteryMedium,
  Wifi,
  WifiOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen, Plot, Device, TreeConflict } from './types';

// --- Mock Data ---
const MOCK_PLOTS: Plot[] = [
  { id: '1', code: '#A-204', status: 'in-progress', treesCount: 142, area: 0.5, lastSync: '5 min ago', progress: 82 },
  { id: '2', code: '#B-112', status: 'pending', treesCount: 0, area: 0.8, lastSync: '1 h ago', progress: 0 },
  { id: '3', code: '#A-203', status: 'completed', treesCount: 156, area: 0.5, lastSync: '3 h ago', progress: 100 },
];

const MOCK_DEVICES: Device[] = [
  { id: 'd1', name: 'Caliper Pro 200', type: 'caliper', status: 'connected', battery: 85, assignedField: 'DBH (Diameter)' },
  { id: 'd2', name: 'Laser Rangefinder', type: 'rangefinder', status: 'disconnected', battery: 0 },
];

const MOCK_CONFLICT: TreeConflict = {
  id: '842',
  plotId: '#204',
  sector: 'North',
  field: 'DBH (Diameter)',
  localValue: '42.5 cm',
  serverValue: '41.2 cm',
  localTime: 'Today, 10:45 AM',
  serverTime: '2h ago'
};

// --- Components ---

const BottomNav = ({ currentScreen, setScreen }: { currentScreen: Screen, setScreen: (s: Screen) => void }) => {
  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dash' },
    { id: 'map', icon: MapIcon, label: 'Maps' },
    { id: 'devices', icon: Bluetooth, label: 'Devices' },
    { id: 'sync', icon: RefreshCw, label: 'Sync' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 pt-3 pb-8 flex items-center justify-between z-50">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setScreen(item.id as Screen)}
          className={`flex flex-col items-center gap-1 transition-colors ${currentScreen === item.id ? 'text-primary' : 'text-slate-400'}`}
        >
          <div className={`p-1 rounded-xl ${currentScreen === item.id ? 'bg-primary/10' : ''}`}>
            <item.icon size={24} fill={currentScreen === item.id ? 'currentColor' : 'none'} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
        </button>
      ))}
      <div className="absolute -top-7 left-1/2 -translate-x-1/2">
        <button 
          onClick={() => setScreen('new-plot')}
          className="size-14 bg-primary text-slate-900 rounded-full shadow-xl shadow-primary/20 flex items-center justify-center border-4 border-bg-light active:scale-90 transition-transform"
        >
          <Plus size={32} strokeWidth={3} />
        </button>
      </div>
    </nav>
  );
};

const Header = ({ title, subtitle, onBack, rightAction }: { title: string, subtitle?: string, onBack?: () => void, rightAction?: React.ReactNode }) => (
  <header className="sticky top-0 z-40 bg-bg-light/80 backdrop-blur-md border-b border-primary/10 px-4 py-3 flex items-center justify-between">
    <div className="flex items-center gap-3">
      {onBack && (
        <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
          <ArrowLeft size={24} />
        </button>
      )}
      <div>
        <h1 className="text-sm font-black leading-none">{title}</h1>
        {subtitle && <p className="text-[10px] font-bold text-primary uppercase tracking-wider mt-1">{subtitle}</p>}
      </div>
    </div>
    {rightAction}
  </header>
);

// --- Screens ---

const Dashboard = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <div className="p-4 space-y-6 pb-28">
    <section className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border-2 border-primary">
          <img src="https://picsum.photos/seed/forester/100" alt="Profile" className="w-full h-full object-cover" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 leading-none mb-0.5">Field Manager</p>
          <h1 className="text-sm font-black">Alex Rivera</h1>
        </div>
      </div>
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
        <span className="size-1.5 rounded-full bg-primary animate-pulse"></span>
        <span className="text-[10px] font-black text-primary uppercase tracking-tighter">Live</span>
      </div>
    </section>

    <section className="bg-white rounded-2xl shadow-sm border border-primary/10 overflow-hidden">
      <div className="p-4 border-b border-slate-100">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Active Project</h2>
            <h3 className="text-lg font-black leading-tight">Reserva Bosque Nuboso</h3>
            <div className="flex items-center gap-1 text-[10px] text-slate-500 font-medium">
              <Navigation size={12} />
              Monteverde Region • ID: PRJ-2024
            </div>
          </div>
          <div className="bg-primary/10 p-2 rounded-lg">
            <TreePine className="text-primary" size={24} />
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between text-[11px] font-black uppercase tracking-wider">
            <span className="text-slate-500">Overall Completion</span>
            <span className="text-primary">65.2%</span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div className="bg-primary h-full rounded-full" style={{ width: '65.2%' }}></div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 divide-x divide-slate-100 bg-slate-50/50">
        <div className="p-3 text-center">
          <p className="text-lg font-black text-slate-900 leading-none">48</p>
          <p className="text-[9px] font-bold uppercase text-slate-400 mt-1">Total Plots</p>
        </div>
        <div className="p-3 text-center">
          <p className="text-lg font-black text-accent leading-none">12</p>
          <p className="text-[9px] font-bold uppercase text-slate-400 mt-1">Active</p>
        </div>
        <div className="p-3 text-center">
          <p className="text-lg font-black text-primary leading-none">36</p>
          <p className="text-[9px] font-bold uppercase text-slate-400 mt-1">Done</p>
        </div>
      </div>
    </section>

    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-[11px] font-black uppercase tracking-widest text-slate-500">Recent Plots</h2>
        <button className="text-[11px] font-black text-primary flex items-center gap-1 uppercase">
          View All <ChevronRight size={14} />
        </button>
      </div>
      <div className="grid grid-cols-1 gap-2">
        {MOCK_PLOTS.map(plot => (
          <div 
            key={plot.id} 
            onClick={() => setScreen('tree-entry')}
            className="bg-white p-3 rounded-xl shadow-sm border border-slate-200 flex items-center gap-3 active:scale-[0.98] transition-transform cursor-pointer"
          >
            <div className={`size-10 shrink-0 rounded-lg flex items-center justify-center border ${plot.status === 'completed' ? 'bg-primary/10 border-primary/20 text-primary' : plot.status === 'in-progress' ? 'bg-accent/10 border-accent/20 text-accent' : 'bg-slate-100 border-slate-200 text-slate-400'}`}>
              <LayoutDashboard size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-bold text-sm truncate">{plot.code}</h4>
                <span className={`text-[8px] px-1.5 py-0.5 rounded font-black uppercase tracking-tighter ${plot.status === 'completed' ? 'bg-primary/10 text-primary' : plot.status === 'in-progress' ? 'bg-accent/10 text-accent' : 'bg-slate-100 text-slate-500'}`}>
                  {plot.status}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 truncate">Synced {plot.lastSync} • Alex R.</p>
            </div>
            <div className="flex gap-1 shrink-0">
              <button className="size-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 hover:text-primary border border-slate-100">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const MapView = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <div className="relative h-full w-full bg-slate-200 overflow-hidden">
    <div className="absolute top-0 left-0 right-0 z-20 p-4">
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <label className="flex items-center h-12 w-full bg-white/95 backdrop-blur shadow-lg rounded-xl px-4 border border-slate-200">
            <Search className="text-slate-400 mr-2" size={20} />
            <input className="w-full bg-transparent border-none focus:ring-0 text-sm font-medium placeholder:text-slate-400" placeholder="Search plots (e.g., #A-204)" />
          </label>
        </div>
        <button className="size-12 flex items-center justify-center rounded-xl bg-white/95 backdrop-blur shadow-lg border border-slate-200 text-slate-700">
          <Layers size={24} />
        </button>
      </div>
    </div>

    {/* Simulated Map Background */}
    <div className="absolute inset-0 bg-[#a8d5ba]">
      <div className="absolute top-[40%] left-[30%]">
        <div className="size-16 rounded-full bg-primary/40 border-2 border-primary flex items-center justify-center backdrop-blur-sm shadow-lg">
          <span className="text-[10px] font-bold text-white drop-shadow-md">#A-201</span>
        </div>
      </div>
      <div className="absolute top-[55%] left-[65%] scale-110">
        <div className="size-20 rounded-lg rotate-12 bg-accent/40 border-2 border-accent flex items-center justify-center backdrop-blur-sm shadow-lg ring-4 ring-primary ring-offset-0">
          <span className="text-[10px] font-bold text-white drop-shadow-md">#A-204</span>
        </div>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative flex items-center justify-center">
          <div className="absolute size-24 bg-blue-500/20 rounded-full animate-pulse"></div>
          <div className="size-5 bg-blue-500 border-2 border-white rounded-full shadow-lg z-10"></div>
        </div>
      </div>
    </div>

    <div className="absolute right-4 bottom-48 flex flex-col gap-3">
      <div className="flex flex-col rounded-xl overflow-hidden shadow-lg border border-slate-200 bg-white/95 backdrop-blur">
        <button className="size-12 flex items-center justify-center text-slate-700 border-b border-slate-100"><Plus size={20} /></button>
        <button className="size-12 flex items-center justify-center text-slate-700"><X size={20} /></button>
      </div>
      <button className="size-12 flex items-center justify-center rounded-xl bg-white/95 backdrop-blur shadow-lg border border-slate-200 text-primary">
        <Navigation size={24} fill="currentColor" />
      </button>
    </div>

    <div className="absolute bottom-4 left-4 right-4 z-30">
      <div className="bg-white rounded-2xl p-4 shadow-2xl border border-slate-200 flex gap-4 items-center">
        <div className="size-20 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0">
          <img src="https://picsum.photos/seed/forest/200" className="w-full h-full object-cover" alt="Plot" />
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-bold text-slate-900 leading-none">Plot #A-204</h3>
              <p className="text-xs text-accent font-semibold mt-1 uppercase tracking-wider">In Progress</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-primary">82%</p>
              <p className="text-[10px] text-slate-500 uppercase">Complete</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <TreePine size={14} className="text-slate-400" />
              <span className="text-sm font-medium text-slate-600">142 Trees</span>
            </div>
            <div className="flex items-center gap-1">
              <Ruler size={14} className="text-slate-400" />
              <span className="text-sm font-medium text-slate-600">0.5 ha</span>
            </div>
          </div>
          <button 
            onClick={() => setScreen('tree-entry')}
            className="mt-1 w-full py-2.5 bg-primary text-slate-900 font-bold rounded-lg text-sm flex items-center justify-center gap-2"
          >
            Open Plot <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  </div>
);

const SyncStatus = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <div className="flex flex-col h-full bg-bg-light">
    <Header title="Synchronization" onBack={() => setScreen('dashboard')} rightAction={<RefreshCw size={20} className="text-slate-400" />} />
    <div className="p-4 space-y-6 flex-1 overflow-y-auto pb-28">
      <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 space-y-2">
        <div className="flex items-center gap-2 text-primary">
          <Wifi size={20} />
          <p className="text-sm font-medium">Connection Status</p>
        </div>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-black">Online</p>
          <p className="text-primary text-xs font-bold uppercase">Stable</p>
        </div>
        <p className="text-slate-500 text-[10px]">Ping: 42ms • Satellite Link</p>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-lg font-black">Overall Progress</p>
            <p className="text-slate-500 text-sm">65% of local data uploaded</p>
          </div>
          <p className="text-primary text-xl font-black">130/200</p>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-3">
          <div className="bg-primary h-3 rounded-full" style={{ width: '65%' }}></div>
        </div>
        <div className="flex justify-between items-center pt-4">
          <div className="flex flex-col">
            <span className="text-slate-400 text-[10px] uppercase font-black">Data Usage</span>
            <span className="text-sm font-bold">12.4 MB / 18.2 MB</span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-slate-400 text-[10px] uppercase font-black">Est. Remaining</span>
            <span className="text-sm font-bold">~2 min 15 sec</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Sync Details</h3>
        <div className="space-y-2">
          {[
            { label: 'Plots Data', status: '45 of 45 items synced', icon: LayoutDashboard, color: 'text-primary', bg: 'bg-primary/10', done: true },
            { label: 'Tree Inventory', status: '85 of 150 items pending', icon: TreePine, color: 'text-slate-400', bg: 'bg-slate-100', done: false },
            { label: 'Site Photos', status: 'Upload failed (Network timeout)', icon: Camera, color: 'text-red-500', bg: 'bg-red-500/10', error: true },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100">
              <div className="flex items-center gap-4">
                <div className={`size-12 rounded-lg flex items-center justify-center ${item.bg} ${item.color}`}>
                  <item.icon size={24} />
                </div>
                <div>
                  <p className="font-bold text-sm">{item.label}</p>
                  <p className={`text-xs ${item.error ? 'text-red-500' : item.done ? 'text-primary' : 'text-slate-400'}`}>{item.status}</p>
                </div>
              </div>
              {item.done ? <CheckCircle2 className="text-primary" size={24} /> : item.error ? <AlertTriangle className="text-red-500" size={24} /> : <RefreshCw className="text-slate-300 animate-spin" size={20} />}
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="text-accent" size={20} />
          <h3 className="text-accent text-xs font-black uppercase tracking-widest">Conflicts Detected (2)</h3>
        </div>
        <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-accent/10">
          <div>
            <p className="text-sm font-bold">Plot #842 - DBH Mismatch</p>
            <p className="text-slate-500 text-[10px]">Local: 42.5cm | Server: 41.2cm</p>
          </div>
          <button 
            onClick={() => setScreen('conflict')}
            className="px-3 py-1 bg-primary text-slate-900 text-[10px] font-black rounded-lg uppercase"
          >
            Resolve
          </button>
        </div>
      </div>
    </div>
    <div className="p-4 bg-white border-t border-slate-200 pb-32">
      <button className="w-full bg-primary py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform">
        <RefreshCw size={20} className="font-black" />
        <span className="font-black uppercase tracking-widest">Sync Now</span>
      </button>
      <p className="text-center text-slate-400 text-[10px] mt-3 font-bold uppercase">Last synced: Today at 08:42 AM</p>
    </div>
  </div>
);

const ConflictResolution = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <div className="flex flex-col h-full bg-bg-light">
    <Header title="Conflict: Tree #842" subtitle="Plot #204 • Sector North" onBack={() => setScreen('sync')} />
    <div className="p-4 pt-6 space-y-6 flex-1 overflow-y-auto pb-40">
      <div>
        <h3 className="text-xl font-black">Resolve Data Conflicts</h3>
        <p className="text-slate-500 text-sm mt-1">Select the most accurate value for each field.</p>
      </div>

      <div className="flex border-b border-primary/20">
        <div className="flex-1 text-center pb-3 border-b-4 border-primary">
          <p className="text-sm font-black">Local Data</p>
          <p className="text-[10px] text-slate-400 font-bold uppercase">Today, 10:45 AM</p>
        </div>
        <div className="flex-1 text-center pb-3 border-b-4 border-transparent opacity-40">
          <p className="text-sm font-black">Server Data</p>
          <p className="text-[10px] text-slate-400 font-bold uppercase">Sync: 2h ago</p>
        </div>
      </div>

      <div className="space-y-8">
        {[
          { label: 'Species', icon: TreePine, local: 'White Oak', server: 'Red Oak', localSub: 'Verified by agent ID: 492', serverSub: 'Last recorded 2023-10-12', selected: 'local' },
          { label: 'DBH (Diameter)', icon: Ruler, local: '42.5 cm', server: '45.0 cm', localSub: 'Measured manually', serverSub: 'Previous LIDAR estimation', selected: 'server' },
          { label: 'Condition', icon: Stethoscope, local: 'Dead', server: 'Healthy', localSub: 'Visual observation', serverSub: 'Status from last season', selected: null },
        ].map((field, i) => (
          <div key={i} className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg text-primary"><field.icon size={20} /></div>
              <h4 className="font-black text-sm uppercase tracking-widest text-slate-500">{field.label}</h4>
            </div>
            <div className="space-y-2">
              <button className={`w-full p-4 rounded-xl border-2 text-left transition-all ${field.selected === 'local' ? 'border-primary bg-primary/5' : 'border-slate-100 bg-white'}`}>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-black">{field.local} (Local)</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{field.localSub}</p>
                  </div>
                  <div className={`size-5 rounded-full border-2 flex items-center justify-center ${field.selected === 'local' ? 'border-primary' : 'border-slate-200'}`}>
                    {field.selected === 'local' && <div className="size-2.5 bg-primary rounded-full" />}
                  </div>
                </div>
              </button>
              <button className={`w-full p-4 rounded-xl border-2 text-left transition-all ${field.selected === 'server' ? 'border-primary bg-primary/5' : 'border-slate-100 bg-white'}`}>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-black">{field.server} (Server)</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{field.serverSub}</p>
                  </div>
                  <div className={`size-5 rounded-full border-2 flex items-center justify-center ${field.selected === 'server' ? 'border-primary' : 'border-slate-200'}`}>
                    {field.selected === 'server' && <div className="size-2.5 bg-primary rounded-full" />}
                  </div>
                </div>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-slate-200 z-50">
      <div className="flex justify-between items-center px-2 mb-3">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resolution Status</p>
        <p className="text-[10px] font-black text-primary uppercase tracking-widest">2 / 3 Fields Selected</p>
      </div>
      <button className="w-full bg-primary py-4 rounded-xl font-black uppercase tracking-widest shadow-lg shadow-primary/20">
        Confirm Resolution
      </button>
      <button onClick={() => setScreen('sync')} className="w-full py-3 text-slate-400 text-xs font-black uppercase tracking-widest mt-1">
        Skip for now
      </button>
    </div>
  </div>
);

const TreeEntry = ({ setScreen }: { setScreen: (s: Screen) => void }) => (
  <div className="flex flex-col h-full bg-bg-light">
    <Header title="Tree #45" subtitle="Parcela A-12" onBack={() => setScreen('dashboard')} rightAction={<Bluetooth size={20} className="text-primary" />} />
    <main className="p-4 space-y-6 overflow-y-auto flex-1 pb-40">
      <section className="bg-white rounded-2xl p-4 shadow-sm border border-primary/5 space-y-4">
        <div className="flex items-center gap-2">
          <TreePine className="text-primary" size={20} />
          <h2 className="font-black text-sm uppercase tracking-widest">Species Identification</h2>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input className="w-full pl-10 pr-4 py-3 bg-bg-light border-none rounded-xl text-sm font-medium" placeholder="Search species (e.g. Oak, Mahogany)" />
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {['Oak', 'Mahogany', 'Cedar', 'Pine'].map((s, i) => (
            <button key={i} className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest shrink-0 ${i === 0 ? 'bg-primary/10 border border-primary/20 text-primary' : 'bg-slate-100 text-slate-500'}`}>
              {s}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl p-4 shadow-sm border border-primary/5 space-y-4">
        <div className="flex items-center gap-2">
          <Ruler className="text-primary" size={20} />
          <h2 className="font-black text-sm uppercase tracking-widest">Measurements</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">DBH (cm)</label>
            <div className="relative">
              <input className="w-full bg-bg-light border-none rounded-xl py-3 px-4 font-mono font-bold text-lg" placeholder="0.0" />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-300 uppercase">cm</span>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Height (m)</label>
            <div className="relative">
              <input className="w-full bg-bg-light border-none rounded-xl py-3 px-4 font-mono font-bold text-lg" placeholder="0.0" />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-300 uppercase">m</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-2xl p-4 shadow-sm border border-primary/5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Camera className="text-primary" size={20} />
            <h2 className="font-black text-sm uppercase tracking-widest">Photo Gallery</h2>
          </div>
          <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">4 Photos</span>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar">
          <button className="size-24 bg-primary/5 border-2 border-dashed border-primary/20 rounded-xl flex flex-col items-center justify-center text-primary shrink-0">
            <Camera size={24} />
            <span className="text-[8px] font-black mt-1 uppercase">Capture</span>
          </button>
          {[1, 2, 3].map(i => (
            <div key={i} className="size-24 rounded-xl overflow-hidden shrink-0 relative">
              <img src={`https://picsum.photos/seed/tree${i}/200`} className="w-full h-full object-cover" alt="Tree" />
              <div className="absolute bottom-0 inset-x-0 bg-black/60 p-1">
                <p className="text-[8px] text-white font-black uppercase text-center truncate">View {i}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl p-4 shadow-sm border border-primary/5 space-y-4">
        <div className="flex items-center gap-2">
          <Stethoscope className="text-primary" size={20} />
          <h2 className="font-black text-sm uppercase tracking-widest">Health Status</h2>
        </div>
        <div className="flex justify-between">
          {[1, 2, 3, 4, 5].map(v => (
            <button key={v} className={`size-12 rounded-xl flex flex-col items-center justify-center border-2 transition-all ${v === 3 ? 'border-primary bg-primary/5' : 'border-transparent bg-slate-50'}`}>
              <span className={`text-xl ${v === 1 ? 'text-red-500' : v === 2 ? 'text-orange-400' : v === 3 ? 'text-yellow-500' : v === 4 ? 'text-lime-500' : 'text-emerald-500'}`}>
                {v === 1 ? '😠' : v === 2 ? '😟' : v === 3 ? '😐' : v === 4 ? '🙂' : '😊'}
              </span>
              <span className={`text-[8px] font-black mt-1 ${v === 3 ? 'text-primary' : 'text-slate-400'}`}>{v}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-3 gap-3">
        <button className="flex flex-col items-center justify-center gap-2 p-4 bg-slate-100 rounded-2xl active:scale-95 transition-transform">
          <Camera size={20} className="text-slate-500" />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Photo</span>
        </button>
        <button 
          onClick={() => setScreen('voice')}
          className="flex flex-col items-center justify-center gap-2 p-4 bg-slate-100 rounded-2xl active:scale-95 transition-transform"
        >
          <Mic size={20} className="text-slate-500" />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Voice</span>
        </button>
        <button className="flex flex-col items-center justify-center gap-2 p-4 bg-primary/10 border border-primary/20 rounded-2xl active:scale-95 transition-transform">
          <Bluetooth size={20} className="text-primary" />
          <span className="text-[10px] font-black uppercase tracking-widest text-primary">Caliper</span>
        </button>
      </div>
    </main>
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 z-50">
      <div className="flex gap-4">
        <button className="flex-1 py-4 rounded-xl border-2 border-slate-100 font-black text-slate-400 uppercase tracking-widest">Save Draft</button>
        <button className="flex-[1.5] py-4 bg-primary rounded-xl font-black text-slate-900 uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
          Next Tree <ChevronRight size={20} strokeWidth={3} />
        </button>
      </div>
    </div>
    <button 
      onClick={() => setScreen('voice')}
      className="fixed bottom-28 right-6 size-16 bg-primary rounded-full shadow-2xl flex items-center justify-center text-slate-900 active:scale-90 transition-transform z-50 border-4 border-white"
    >
      <Mic size={28} strokeWidth={3} />
    </button>
  </div>
);

const VoiceRecord = ({ setScreen }: { setScreen: (s: Screen) => void }) => {
  const [isRecording, setIsRecording] = useState(true);
  
  return (
    <div className="flex flex-col h-full bg-[#1a2e12]">
      <header className="p-4 flex items-center justify-between border-b border-white/10">
        <button onClick={() => setScreen('tree-entry')} className="size-10 flex items-center justify-center rounded-full text-white hover:bg-white/10">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-white font-black uppercase tracking-widest">Voice Observation</h2>
        <div className="size-10"></div>
      </header>
      
      <div className="p-4 py-8">
        <h3 className="text-white text-2xl font-black">Tree ID: #4402</h3>
        <p className="text-primary font-bold mt-1">Douglas Fir (Pseudotsuga menziesii)</p>
      </div>

      <div className="mx-4 p-6 bg-white rounded-2xl space-y-4 shadow-2xl">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="size-2.5 bg-accent rounded-full animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Live Waveform</span>
          </div>
          <span className="text-accent font-mono font-bold">02:45</span>
        </div>
        <div className="h-32 flex items-center justify-center gap-1">
          {[...Array(30)].map((_, i) => (
            <motion.div 
              key={i}
              animate={{ height: [10, Math.random() * 80 + 10, 10] }}
              transition={{ repeat: Infinity, duration: 0.5 + Math.random(), ease: "easeInOut" }}
              className="w-1.5 bg-accent rounded-full"
            />
          ))}
        </div>
        <div className="flex justify-between pt-4 border-t border-slate-50">
          <span className="text-[10px] font-black text-slate-300 uppercase">Est. Size: 1.2 MB</span>
          <span className="text-[10px] font-black text-slate-300 uppercase">Storage: 84% Free</span>
        </div>
      </div>

      <div className="flex-1 p-4 mt-4">
        <div className="h-full bg-white/5 border-2 border-dashed border-white/10 rounded-2xl p-6 relative overflow-hidden">
          <p className="text-white/30 text-[10px] font-black uppercase tracking-widest mb-4">Live Transcription</p>
          <p className="text-white/80 text-lg leading-relaxed font-medium">
            "Observed needle browning on lower branches. Possible signs of needle cast fungus. DBH measurement confirms steady growth but vigor index is slightly down compared to last year..."
            <span className="inline-block w-1 h-6 bg-primary ml-1 animate-pulse align-middle" />
          </p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-t-[40px] shadow-2xl">
        <div className="flex items-center justify-around mb-10">
          <button className="flex flex-col items-center gap-2 group">
            <div className="size-14 rounded-full border-2 border-slate-100 flex items-center justify-center text-slate-300 group-active:scale-95 transition-transform">
              <X size={28} />
            </div>
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Discard</span>
          </button>
          
          <button 
            onClick={() => setIsRecording(!isRecording)}
            className="relative size-24 bg-accent rounded-full flex items-center justify-center shadow-xl shadow-accent/40 z-10 active:scale-90 transition-transform"
          >
            {isRecording && <div className="absolute inset-0 bg-accent/20 rounded-full animate-ping" />}
            <div className="size-8 bg-white rounded-sm" />
          </button>

          <button className="flex flex-col items-center gap-2 group">
            <div className="size-14 rounded-full bg-[#1a2e12] flex items-center justify-center text-white group-active:scale-95 transition-transform">
              <Check size={28} />
            </div>
            <span className="text-[10px] font-black text-[#1a2e12] uppercase tracking-widest">Save</span>
          </button>
        </div>
        <button className="w-full bg-[#1a2e12] text-white py-5 rounded-2xl font-black text-lg uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl">
          <Save size={24} />
          Save to Tree Record
        </button>
      </div>
    </div>
  );
};

const DeviceConfig = ({ setScreen }: { setScreen: (s: Screen) => void }) => {
  const [btEnabled, setBtEnabled] = useState(true);

  return (
    <div className="flex flex-col h-full bg-bg-light">
      <Header title="Device Configuration" onBack={() => setScreen('dashboard')} rightAction={<Info size={20} className="text-slate-400" />} />
      <div className="p-4 space-y-6 flex-1 overflow-y-auto pb-28">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`size-12 rounded-xl flex items-center justify-center transition-colors ${btEnabled ? 'bg-accent/10 text-accent' : 'bg-slate-100 text-slate-400'}`}>
              <Bluetooth size={24} />
            </div>
            <div>
              <p className="font-black text-sm uppercase tracking-widest">Bluetooth Connectivity</p>
              <p className="text-xs text-slate-400 font-bold uppercase">{btEnabled ? 'Scanning for sensors...' : 'Disabled'}</p>
            </div>
          </div>
          <button 
            onClick={() => setBtEnabled(!btEnabled)}
            className={`w-14 h-8 rounded-full p-1 transition-colors relative ${btEnabled ? 'bg-accent' : 'bg-slate-200'}`}
          >
            <div className={`size-6 bg-white rounded-full shadow-md transition-transform ${btEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500">Paired Devices</h2>
            <span className="text-[10px] font-black text-primary uppercase tracking-widest">Active</span>
          </div>
          
          {MOCK_DEVICES.map(device => (
            <div key={device.id} className={`bg-white rounded-2xl border p-4 shadow-sm transition-all ${device.status === 'connected' ? 'border-l-4 border-l-accent border-slate-200' : 'border-slate-200 opacity-60'}`}>
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3">
                  <div className={`p-2 rounded-lg ${device.status === 'connected' ? 'bg-accent/10 text-accent' : 'bg-slate-100 text-slate-400'}`}>
                    {device.type === 'caliper' ? <Ruler size={20} /> : <Smartphone size={20} />}
                  </div>
                  <div>
                    <h3 className="font-black text-sm uppercase tracking-widest">{device.name}</h3>
                    <p className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-1 ${device.status === 'connected' ? 'text-green-500' : 'text-slate-400'}`}>
                      {device.status === 'connected' && <span className="size-1.5 rounded-full bg-green-500 animate-pulse" />}
                      {device.status}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {device.status === 'connected' && (
                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-1 text-slate-400">
                        <span className="text-[10px] font-black">{device.battery}%</span>
                        <BatteryMedium size={14} />
                      </div>
                    </div>
                  )}
                  <button className="text-slate-300 hover:text-accent transition-colors">
                    <Settings size={18} />
                  </button>
                </div>
              </div>
              {device.status === 'connected' ? (
                <div className="bg-slate-50 rounded-xl p-3 border border-dashed border-slate-200 flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Assigned Field</span>
                  <div className="flex items-center gap-2 text-accent font-black text-[10px] bg-white px-3 py-1 rounded-full border border-accent/20 uppercase tracking-widest">
                    <TreePine size={12} />
                    {device.assignedField}
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button className="flex-1 py-2.5 bg-accent text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-accent/20">Reconnect</button>
                  <button className="px-4 py-2.5 border border-slate-200 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-xl">Forget</button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4 py-6">
          <button className="w-full py-4 bg-accent/10 border-2 border-accent/20 text-accent rounded-full font-black uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-transform">
            <Search size={20} />
            Scan for New Devices
          </button>
          <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-wider max-w-[240px]">
            Ensure your external hardware is in pairing mode before scanning.
          </p>
        </div>

        <div className="relative h-32 w-full rounded-2xl overflow-hidden bg-slate-200 border border-slate-200 group cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4 z-10">
            <div className="flex items-center gap-2 text-white">
              <Navigation size={14} fill="currentColor" />
              <span className="text-[10px] font-black uppercase tracking-widest">Olympic National Forest Site</span>
            </div>
          </div>
          <img src="https://picsum.photos/seed/map/600/300" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Map" />
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('dashboard');

  return (
    <div className="max-w-md mx-auto h-screen bg-bg-light shadow-2xl relative overflow-hidden font-sans">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
          className="h-full"
        >
          {screen === 'dashboard' && <Dashboard setScreen={setScreen} />}
          {screen === 'map' && <MapView setScreen={setScreen} />}
          {screen === 'sync' && <SyncStatus setScreen={setScreen} />}
          {screen === 'conflict' && <ConflictResolution setScreen={setScreen} />}
          {screen === 'devices' && <DeviceConfig setScreen={setScreen} />}
          {screen === 'voice' && <VoiceRecord setScreen={setScreen} />}
          {screen === 'tree-entry' && <TreeEntry setScreen={setScreen} />}
          {screen === 'new-plot' && (
            <div className="flex flex-col h-full bg-bg-light">
              <Header title="Nueva Parcela" onBack={() => setScreen('dashboard')} />
              <main className="p-4 space-y-6 overflow-y-auto flex-1 pb-32">
                <section className="space-y-3">
                  <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Ubicación y Área</h2>
                  <div className="space-y-2">
                    {[
                      { label: 'Coordenadas GPS', value: '-12.04637, -77.04279', icon: Navigation },
                      { label: 'Área Calculada', value: '0.5 ha', icon: Ruler },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-primary/10">
                        <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                          <item.icon size={24} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
                          <p className="text-base font-black">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Información General</h2>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Código de Parcela</label>
                      <input className="w-full bg-white border border-slate-100 rounded-xl px-4 py-3 font-bold text-sm focus:ring-2 focus:ring-primary outline-none" placeholder="#A-205" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Forma de la Parcela</label>
                      <select className="w-full bg-white border border-slate-100 rounded-xl px-4 py-3 font-bold text-sm focus:ring-2 focus:ring-primary outline-none appearance-none">
                        <option>Rectangular</option>
                        <option>Circular</option>
                        <option>Cuadrada</option>
                      </select>
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Asignación</h2>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Supervisor Asignado</label>
                    <div className="relative">
                      <select className="w-full bg-white border border-slate-100 rounded-xl px-4 py-3 font-bold text-sm focus:ring-2 focus:ring-primary outline-none appearance-none">
                        <option>Ing. Carlos Ruiz</option>
                        <option>Dra. Elena Martínez</option>
                      </select>
                    </div>
                  </div>
                </section>
              </main>
              <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-slate-200 z-50">
                <div className="flex gap-3">
                  <button onClick={() => setScreen('dashboard')} className="flex-1 py-4 rounded-xl border-2 border-slate-100 font-black text-slate-400 uppercase tracking-widest">Cancelar</button>
                  <button className="flex-[1.5] py-4 bg-primary rounded-xl font-black text-slate-900 uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                    <Save size={20} /> Guardar Parcela
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {['dashboard', 'map', 'devices', 'sync'].includes(screen) && (
        <BottomNav currentScreen={screen} setScreen={setScreen} />
      )}
    </div>
  );
}
