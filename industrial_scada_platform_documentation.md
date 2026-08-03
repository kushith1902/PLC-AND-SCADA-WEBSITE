# Comprehensive System Architecture & Technical Documentation
## Industrial Smart PLC & SCADA Monitoring Platform with AI Predictive Maintenance & Digital Twin

---

### Executive Summary

The **Industrial Smart PLC & SCADA Monitoring Platform with AI Predictive Maintenance & Digital Twin** is an enterprise-grade Industry 4.0 platform built for high-availability industrial facilities, specifically tailored for a **500 MW Coal-Fired Thermal Power Plant**. The platform integrates real-time hardware protocol communication, high-framerate WebGL 3D digital twin rendering, dynamic SVG process mimic diagrams, machine learning anomaly detection, ISA-18.2 compliant alarm escalation, and regulatory report generation.

---

### 1. System Architecture

```
+-----------------------------------------------------------------------------------+
|                        REAL INDUSTRIAL HARDWARE & SENSORS                         |
|   Siemens S7-1500  |  Allen Bradley CompactLogix  |  Schneider M340  |  ESP32   |
+------------------------------------------+----------------------------------------+
                                           |
                                           v
+-----------------------------------------------------------------------------------+
|                     INDUSTRIAL PROTOCOL COMMUNICATION LAYER                       |
|   OPC UA (opc.tcp://)  |  Modbus TCP (Port 502)  |  S7 Comm  |  MQTT (v5.0)     |
+------------------------------------------+----------------------------------------+
                                           |
                                           v
+-----------------------------------------------------------------------------------+
|                   FASTAPI BACKEND & TELEMETRY ENGINE (Python 3.14)                |
|  - Thermodynamics & Electromechanical Physics Engine (0.5s Loop)                   |
|  - Multi-Protocol Register Polling Gateway (pymodbus, asyncua, paho-mqtt)         |
|  - Real-time WebSockets Broadcast Server (ws://localhost:8000/ws/telemetry)       |
+--------------------+-------------------------------------+------------------------+
                     |                                     |
                     v                                     v
+------------------------------------+   +------------------------------------------+
|  AI PREDICTIVE MAINTENANCE ENGINE  |   |        SQLITE / POSTGRESQL STORE         |
| - Isolation Forest Anomaly Scoring |   | - Users, Equipment, Sensors, Alarms      |
| - RUL Remaining Useful Life (hrs)  |   | - Audit Trail & Maintenance Logs         |
| - 128-Point Vibration FFT Spectrum |   | - Time-series Telemetry Downsampling     |
+--------------------+---------------+   +--------------------+---------------------+
                     |                                        |
                     +-------------------+--------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|               REACT 19 / VITE ENTERPRISE SCADA DASHBOARD (TypeScript)             |
| - Live Animated SVG SCADA Mimic (Water/Steam Loops, Pump & Valve Controls)        |
| - WebGL 3D Digital Twin (Three.js Shader Heatmaps & Vibration Oscillations)      |
| - Industrial Tag Register Inspector (DB Blocks, Holding Registers, Coils)        |
| - ISA-18.2 Alarm Center (Critical, Warning, Info + Sound Alert + Ack Logs)        |
| - Energy Losses Waterfall Charts (Apache ECharts) & OEE Breakdown                 |
| - Automated PDF & CSV Report Generator                                           |
+-----------------------------------------------------------------------------------+
```

---

### 2. Supported Industrial Protocols & Hardware Drivers

| Hardware Device | Protocol | Port / Interface | Security Policy | Scan Interval |
| :--- | :--- | :--- | :--- | :--- |
| **Siemens S7-1500** | Siemens S7 / PROFINET | TCP Port 102 | DB Block Permission | 3.8 ms |
| **Schneider Modicon M340** | Modbus TCP | TCP Port 502 | Unit ID 1 | 5.2 ms |
| **Kepware KEPServerEX** | OPC UA Binary | `opc.tcp://...:4840` | Basic256Sha256 / SignAndEncrypt | 2.4 ms |
| **ESP32 IoT Sensor Mesh** | MQTT v5.0 | TCP Port 1883 | QoS 1 / TLS 1.3 | 8.1 ms |

---

### 3. Thermal Power Plant Process & Telemetry Variables

| Component Code | Name | Telemetry Parameters | Normal Range | Unit |
| :--- | :--- | :--- | :--- | :--- |
| **BLR-01** | Boiler Unit Alpha | Furnace Temperature, Main Steam Pressure | 540 - 560 | °C / Bar |
| **TRB-01** | Steam Turbine Assembly | Shaft Speed (RPM), Radial Vibration RMS | 3000 / 0.8 - 1.5 | RPM / mm/s |
| **GEN-01** | 500MW Electrical Generator | Active Power Output, Frequency, Power Factor | 490 - 500 / 50.0 | MW / Hz |
| **PMP-01A** | Boiler Feed Water Pump A | Discharge Pressure, Flow Rate | 190 - 200 | Bar / m³/h |
| **FAN-ID-02** | Induced Draft Fan 02 | Motor Current, Fan Vibration | 45 - 60 / 1.5 - 2.5 | A / mm/s |

---

### 4. AI Predictive Maintenance Engine & FFT Formulations

#### 4.1 Anomaly Scoring & Mahalanobis Distance
$$\text{Anomaly Score} = \min\left(100, \left(0.70 \cdot \frac{V_{\text{rms}} - V_{\text{base}}}{V_{\text{limit}} - V_{\text{base}}} + 0.30 \cdot \frac{T - T_{\text{base}}}{T_{\text{limit}} - T_{\text{base}}}\right) \times 100\right)$$

#### 4.2 Remaining Useful Life (RUL)
$$\text{Health Score (\%)} = \max(5.0, 100.0 - \text{Anomaly Score})$$
$$\text{RUL (Hours)} = \text{Health Score} \times 22.5$$

#### 4.3 Vibration FFT Defect Harmonics
- **1X Shaft Speed**: $50.0\text{ Hz}$ ($3000\text{ RPM}$)
- **2X Harmonic**: $100.0\text{ Hz}$ (Misalignment Indicator)
- **Outer Race Defect (BPFO)**: $140.0\text{ Hz}$ (Bearing Spalling Peak)

---

### 5. Database ER Schema (SQLAlchemy / SQLite / PostgreSQL)

```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR UNIQUE NOT NULL,
    full_name VARCHAR,
    email VARCHAR UNIQUE,
    hashed_password VARCHAR,
    role VARCHAR DEFAULT 'Operator',
    department VARCHAR,
    status VARCHAR DEFAULT 'Active',
    last_login TIMESTAMP
);

CREATE TABLE equipment (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    equipment_code VARCHAR UNIQUE NOT NULL,
    name VARCHAR,
    category VARCHAR,
    status VARCHAR DEFAULT 'Running',
    health_score FLOAT,
    running_hours FLOAT,
    efficiency FLOAT,
    last_maintenance TIMESTAMP
);

CREATE TABLE alarms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    equipment_code VARCHAR,
    priority VARCHAR, -- Critical, Warning, Information
    message VARCHAR,
    value FLOAT,
    status VARCHAR DEFAULT 'Active', -- Active, Acknowledged, Shelved
    acknowledged_by VARCHAR
);

CREATE TABLE audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    username VARCHAR,
    role VARCHAR,
    action VARCHAR,
    target VARCHAR,
    details VARCHAR
);
```

---

### 6. REST API & WebSockets Specification

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `ws://localhost:8000/ws/telemetry` | WebSocket | Real-time 0.5s telemetry broadcast & control stream |
| `/api/v1/telemetry` | GET | Returns latest snapshot of thermodynamic parameters |
| `/api/v1/plc/devices` | GET | Returns status of Siemens S7, Modbus TCP, and OPC UA drivers |
| `/api/v1/ai/predictions` | GET | Returns machine learning RUL & feature importance rankings |
| `/api/v1/control/pump` | POST | Override control for Feed Water Pumps (Start/Stop) |
| `/api/v1/control/trip` | POST | Trigger emergency turbine shutdown |
| `/api/v1/reports/download` | GET | Download shift reports in CSV or PDF format |

---

### 7. User & Operator Manual

#### 7.1 Navigation Tabs
1. **Home Dashboard**: Quick KPI summary, plant generation line graphs, and asset health status.
2. **Live SCADA Mimic**: Dynamic process schematic with fluid animations and interactive pump/trip controls.
3. **3D Digital Twin**: WebGL scene renderer with OrbitControls, Thermal Heatmaps, Vibration Oscillations, and Exploded View mode.
4. **PLC Devices & Tags**: Hardware scan cycle metrics and live register inspector (DB Blocks, Holding Registers, Coils).
5. **AI Predictive Maint.**: Anomaly Scores, RUL predictions, SHAP feature importance, and vibration FFT graphs.
6. **Energy & OEE**: Heat rate efficiency, carbon emissions, and loss waterfall charts.
7. **Alarm Center**: ISA-18.2 compliant table with priority filtering, sound mute toggle, and acknowledgement logging.
8. **Reports & Audits**: Export CSV data and generate printable PDF compliance reports.

---

### 8. Installation & Deployment Guide

#### 8.1 Backend Deployment (FastAPI)
```bash
# 1. Navigate to backend directory
cd backend

# 2. Install Python dependencies
pip install -r requirements.txt

# 3. Launch FastAPI server
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

#### 8.2 Frontend Deployment (Vite + React)
```bash
# 1. Install Node.js dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build production bundle
npm run build
```

---

*Documentation Version: 2.0.0 | Enterprise Production Ready*
