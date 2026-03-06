export type Screen = 'dashboard' | 'map' | 'new-plot' | 'sync' | 'conflict' | 'devices' | 'voice' | 'tree-entry';

export interface Plot {
  id: string;
  code: string;
  status: 'completed' | 'in-progress' | 'pending';
  treesCount: number;
  area: number;
  lastSync: string;
  progress: number;
}

export interface TreeConflict {
  id: string;
  plotId: string;
  sector: string;
  field: string;
  localValue: string;
  serverValue: string;
  localTime: string;
  serverTime: string;
}

export interface Device {
  id: string;
  name: string;
  type: 'caliper' | 'rangefinder';
  status: 'connected' | 'disconnected';
  battery: number;
  assignedField?: string;
}
