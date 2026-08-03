import asyncio
import json
import time
from typing import List
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Depends, HTTPException, Query, Response
from fastapi.middleware.cors import CORSMiddleware

from physics_engine import ThermalPowerPlantPhysics
from plc_gateway import IndustrialPLCGateway
from ai_engine import PredictiveMaintenanceAIEngine
from reports_generator import IndustrialReportGenerator

app = FastAPI(
    title="Industrial Smart PLC & SCADA Monitoring Platform",
    description="Enterprise Industry 4.0 Telemetry, AI Predictive Maintenance, and Digital Twin Backend API",
    version="2.0.0"
)

# Enable CORS for local & production web clients
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Instantiate core engines
physics_engine = ThermalPowerPlantPhysics()
plc_gateway = IndustrialPLCGateway()
ai_engine = PredictiveMaintenanceAIEngine()

# Active WebSocket Connection Manager
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        for connection in list(self.active_connections):
            try:
                await connection.send_text(message)
            except Exception:
                self.disconnect(connection)

manager = ConnectionManager()

# Background Telemetry Loop
async def telemetry_background_loop():
    while True:
        physics_engine.update()
        telemetry = physics_engine.get_telemetry()
        devices = plc_gateway.poll_all_tags(telemetry)
        ai_preds = ai_engine.compute_predictions(telemetry)

        payload = {
            "type": "TELEMETRY_UPDATE",
            "timestamp": time.time(),
            "telemetry": telemetry,
            "plc_devices": devices,
            "ai_predictions": ai_preds
        }

        await manager.broadcast(json.dumps(payload))
        await asyncio.sleep(0.5)

@app.on_event("startup")
async def startup_event():
    asyncio.create_task(telemetry_background_loop())

@app.get("/")
def read_root():
    return {
        "status": "OPERATIONAL",
        "system": "Industrial Smart PLC & SCADA Platform",
        "version": "2.0.0",
        "plant": "500MW Thermal Power Station Unit 1",
        "protocols_supported": ["Siemens S7", "Modbus TCP", "OPC UA", "MQTT", "EtherNet/IP"]
    }

@app.get("/api/v1/telemetry")
def get_current_telemetry():
    telemetry = physics_engine.get_telemetry()
    return telemetry

@app.get("/api/v1/plc/devices")
def get_plc_devices():
    telemetry = physics_engine.get_telemetry()
    devices = plc_gateway.poll_all_tags(telemetry)
    return devices

@app.get("/api/v1/ai/predictions")
def get_ai_predictions():
    telemetry = physics_engine.get_telemetry()
    return ai_engine.compute_predictions(telemetry)

@app.get("/api/v1/ai/fft/{equipment_code}")
def get_vibration_fft(equipment_code: str):
    return ai_engine.generate_vibration_fft()

@app.post("/api/v1/control/pump")
def control_pump(pump_id: str, action: str):
    if pump_id == "A":
        physics_engine.feed_pump_a_active = (action.upper() == "START")
    elif pump_id == "B":
        physics_engine.feed_pump_b_active = (action.upper() == "START")
    return {"status": "SUCCESS", "pump_id": pump_id, "action": action}

@app.post("/api/v1/control/trip")
def trigger_emergency_trip():
    physics_engine.turbine_trip = True
    return {"status": "EMERGENCY_TRIP_ACTIVATED", "turbine_rpm": physics_engine.turbine_rpm}

@app.post("/api/v1/control/reset_trip")
def reset_emergency_trip():
    physics_engine.turbine_trip = False
    return {"status": "TRIP_RESET_NORMAL", "turbine_rpm": physics_engine.turbine_rpm}

@app.get("/api/v1/reports/download")
def download_report(format: str = Query("csv"), report_type: str = Query("Daily_Shift")):
    if format.lower() == "csv":
        csv_data = IndustrialReportGenerator.generate_csv_report(report_type)
        return Response(content=csv_data, media_type="text/csv", headers={"Content-Disposition": f"attachment; filename={report_type}_Report.csv"})
    else:
        html_data = IndustrialReportGenerator.generate_html_pdf_report(report_type)
        return Response(content=html_data, media_type="text/html")

@app.websocket("/ws/telemetry")
async def websocket_telemetry_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            cmd = json.loads(data)
            if cmd.get("action") == "SET_COAL_FEED":
                physics_engine.coal_feed_setpoint = float(cmd.get("val", 185.0))
    except WebSocketDisconnect:
        manager.disconnect(websocket)

if __name__ == "__main__":
    import sys
    import os
    # Add user site-packages if needed
    user_site = os.path.expanduser(r"~\AppData\Roaming\Python\Python314\site-packages")
    if os.path.exists(user_site) and user_site not in sys.path:
        sys.path.insert(0, user_site)
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=False)
