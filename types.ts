
export interface ModuleInfo {
  id: string;
  code: string;
  name: string;
  hours: number;
  description: string;
  units: UnitInfo[];
}

export interface UnitInfo {
  id: string;
  code: string;
  name: string;
  hours: number;
  content: string[];
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}
