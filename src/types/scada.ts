export type UserRole = 
  | 'Operator'
  | 'Shift Engineer'
  | 'Maintenance Engineer'
  | 'Electrical Engineer'
  | 'Instrumentation Engineer'
  | 'Plant Manager'
  | 'Admin';

export interface TelemetryData {
  timestamp: number;
  coal_feed_rate: number;
  boiler_temp: number;
  boiler_pressure: number;
  steam_drum_level: number;
  superheater_temp: number;
  turbine_rpm: number;
  turbine_vibration: number;
  turbine_bearing_temp: number;
  generator_mw: number;
  generator_mvar: number;
  generator_freq: number;
  generator_voltage: number;
  power_factor: number;
  condenser_vacuum: number;
  cooling_water_in: number;
  cooling_water_out: number;
  id_fan_vibration: number;
  feed_pump_pressure: number;
  plant_oee: number;
  feed_pump_a_active: boolean;
  feed_pump_b_active: boolean;
  turbine_trip: boolean;
  boiler_fire_status: boolean;
}

export interface PLCTag {
  address?: string;
  node_id?: string;
  topic?: string;
  name: string;
  type: string;
  raw_val: number | string | boolean;
}

export interface PLCDevice {
  name: string;
  ip: string;
  protocol: string;
  rack?: number;
  slot?: number;
  port?: number;
  status: 'Connected' | 'Disconnected' | 'Fault';
  scan_time_ms: number;
  packets_sec: number;
  tags: PLCTag[];
}

export interface FeatureImportance {
  feature: string;
  importance: number;
  current_val: string;
}

export interface AIPrediction {
  equipment_code: string;
  name: string;
  health_score: number;
  anomaly_score: number;
  rul_hours: number;
  failure_probability: number;
  predicted_failure_mode: string;
  risk_level: 'Low' | 'Medium' | 'High' | 'Critical';
  recommendation: string;
  xai_feature_importance: FeatureImportance[];
}

export interface AlarmItem {
  id: number;
  timestamp: string;
  equipment_code: string;
  sensor_code: string;
  priority: 'Critical' | 'Warning' | 'Information';
  message: string;
  value: number;
  unit: string;
  status: 'Active' | 'Acknowledged' | 'Shelved' | 'Cleared';
  acknowledged_by?: string;
}

export interface AuditLogItem {
  id: number;
  timestamp: string;
  username: string;
  role: UserRole;
  action: string;
  target: string;
  details: string;
}
