import { TelemetryData, PLCDevice, AIPrediction } from '../types/scada';

export interface TelemetryPayload {
  telemetry: TelemetryData;
  plc_devices: Record<string, PLCDevice>;
  ai_predictions: Record<string, AIPrediction>;
}

class TelemetryService {
  private ws: WebSocket | null = null;
  private listeners: ((data: TelemetryPayload) => void)[] = [];
  private currentData: TelemetryPayload;

  constructor() {
    // Initial State Fallback
    this.currentData = {
      telemetry: {
        timestamp: Date.now() / 1000,
        coal_feed_rate: 185.0,
        boiler_temp: 545.2,
        boiler_pressure: 172.5,
        steam_drum_level: 52.0,
        superheater_temp: 540.0,
        turbine_rpm: 3000.0,
        turbine_vibration: 1.15,
        turbine_bearing_temp: 68.4,
        generator_mw: 492.5,
        generator_mvar: 125.0,
        generator_freq: 50.00,
        generator_voltage: 22.1,
        power_factor: 0.951,
        condenser_vacuum: -92.4,
        cooling_water_in: 28.2,
        cooling_water_out: 37.8,
        id_fan_vibration: 1.85,
        feed_pump_pressure: 195.0,
        plant_oee: 91.8,
        feed_pump_a_active: true,
        feed_pump_b_active: true,
        turbine_trip: false,
        boiler_fire_status: true,
      },
      plc_devices: {
        "PLC_SIEMENS_S7_1500": {
          name: "Siemens S7-1500 (Boiler & Turbine Controller)",
          ip: "192.168.1.100",
          protocol: "Siemens S7 Protocol / PROFINET",
          rack: 0,
          slot: 1,
          status: "Connected",
          scan_time_ms: 3.8,
          packets_sec: 240,
          tags: [
            { address: "DB10.CBD0", name: "Boiler_Temp_PV", type: "REAL", raw_val: 545.2 },
            { address: "DB10.CBD4", name: "Boiler_Press_PV", type: "REAL", raw_val: 172.5 },
            { address: "DB12.CBD0", name: "Turbine_Speed_RPM", type: "DINT", raw_val: 3000 },
            { address: "DB12.CBD4", name: "Turbine_Vib_RMS", type: "REAL", raw_val: 1.15 }
          ]
        },
        "PLC_MODBUS_SCHNEIDER": {
          name: "Schneider Modicon M340 (Feed Water)",
          ip: "192.168.1.102",
          protocol: "Modbus TCP",
          port: 502,
          status: "Connected",
          scan_time_ms: 5.2,
          packets_sec: 180,
          tags: [
            { address: "40001", name: "Pump_A_Pressure_Bar", type: "Holding Register", raw_val: 195 },
            { address: "00001", name: "Pump_A_Start_Coil", type: "Coil", raw_val: true }
          ]
        },
        "OPCUA_SERVER_KEPWARE": {
          name: "Kepware KEPServerEX (OPC UA Gateway)",
          ip: "opc.tcp://192.168.1.120:4840",
          protocol: "OPC UA (Binary TCP / Basic256Sha256)",
          status: "Connected",
          scan_time_ms: 2.4,
          packets_sec: 450,
          tags: [
            { node_id: "ns=2;s=ThermalPlant.Generator.ActivePowerMW", name: "Gen_Active_MW", type: "Double", raw_val: 492.5 },
            { node_id: "ns=2;s=ThermalPlant.Generator.GridFrequency", name: "Grid_Frequency_Hz", type: "Double", raw_val: 50.00 }
          ]
        }
      },
      ai_predictions: {
        "TRB-01": {
          equipment_code: "TRB-01",
          name: "Steam Turbine Assembly",
          health_score: 94.5,
          anomaly_score: 5.5,
          rul_hours: 1840,
          failure_probability: 0.055,
          predicted_failure_mode: "Bearing Outer Race Defect (BPFO @ 142Hz)",
          risk_level: "Low",
          recommendation: "Inspect lube oil viscosity at next scheduled outage.",
          xai_feature_importance: [
            { feature: "Turbine Vibration RMS (mm/s)", importance: 0.65, current_val: "1.15 mm/s" },
            { feature: "Bearing Temperature (°C)", importance: 0.22, current_val: "68.4 °C" },
            { feature: "Shaft Speed (RPM)", importance: 0.08, current_val: "3000 RPM" }
          ]
        },
        "PMP-01A": {
          equipment_code: "PMP-01A",
          name: "Boiler Feed Water Pump A",
          health_score: 87.4,
          anomaly_score: 12.6,
          rul_hours: 640,
          failure_probability: 0.126,
          predicted_failure_mode: "Mechanical Seal Leakage & Cavitation",
          risk_level: "Medium",
          recommendation: "Schedule mechanical seal replacement during low demand shift.",
          xai_feature_importance: [
            { feature: "Pump Discharge Pressure", importance: 0.58, current_val: "195 Bar" },
            { feature: "Vibration RMS", importance: 0.28, current_val: "2.1 mm/s" }
          ]
        }
      }
    };

    this.connectWebSocket();
    this.startSimulationFallback();
  }

  private connectWebSocket() {
    try {
      this.ws = new WebSocket('ws://localhost:8000/ws/telemetry');
      this.ws.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (payload.type === 'TELEMETRY_UPDATE') {
            this.currentData = {
              telemetry: payload.telemetry,
              plc_devices: payload.plc_devices,
              ai_predictions: payload.ai_predictions
            };
            this.notifyListeners();
          }
        } catch (err) {
          console.error('Error parsing WS telemetry data', err);
        }
      };

      this.ws.onclose = () => {
        setTimeout(() => this.connectWebSocket(), 3000);
      };
    } catch (e) {
      // WebSocket connection failed, simulation fallback will operate
    }
  }

  private startSimulationFallback() {
    setInterval(() => {
      if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
        // Physics update simulation fallback for UI responsiveness
        const t = Date.now() / 1000;
        const noise = (amp: number) => (Math.random() - 0.5) * amp;
        const sin = (per: number, amp: number) => Math.sin(t / per) * amp;

        const telem = this.currentData.telemetry;
        telem.timestamp = t;
        telem.coal_feed_rate = Math.max(0, 185.0 + sin(20, 3) + noise(1));
        telem.boiler_temp = 545.0 + sin(15, 2) + noise(0.5);
        telem.boiler_pressure = 172.5 + sin(10, 1) + noise(0.3);
        telem.steam_drum_level = Math.max(20, Math.min(80, 52.0 + sin(8, 2)));
        
        if (!telem.turbine_trip) {
          telem.turbine_rpm = 3000.0 + sin(5, 5) + noise(1.5);
          telem.turbine_vibration = Math.max(0.2, 1.15 + sin(6, 0.08) + noise(0.02));
          telem.turbine_bearing_temp = 68.4 + sin(30, 0.5) + noise(0.1);
          telem.generator_mw = Math.max(0, 492.5 + sin(10, 4) + noise(1));
          telem.generator_freq = 50.00 + sin(15, 0.03) + noise(0.005);
        } else {
          telem.turbine_rpm = Math.max(0, telem.turbine_rpm * 0.95);
          telem.turbine_vibration = Math.max(0.1, telem.turbine_vibration * 0.9);
          telem.generator_mw = 0;
          telem.generator_freq = 0;
        }

        this.notifyListeners();
      }
    }, 500);
  }

  public subscribe(callback: (data: TelemetryPayload) => void) {
    this.listeners.push(callback);
    callback(this.currentData);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(cb => cb(this.currentData));
  }

  public togglePump(pumpId: 'A' | 'B', start: boolean) {
    if (pumpId === 'A') this.currentData.telemetry.feed_pump_a_active = start;
    if (pumpId === 'B') this.currentData.telemetry.feed_pump_b_active = start;
    this.notifyListeners();
  }

  public toggleEmergencyTrip(trip: boolean) {
    this.currentData.telemetry.turbine_trip = trip;
    this.notifyListeners();
  }
}

export const telemetryService = new TelemetryService();
