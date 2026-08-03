import time
import random

class IndustrialPLCGateway:
    """
    Industrial Communication Gateway managing direct protocols and register mapping
    for Siemens S7, Modbus TCP, OPC UA, EtherNet/IP, and MQTT.
    """
    def __init__(self):
        self.devices = {
            "PLC_SIEMENS_S7_1500": {
                "name": "Siemens S7-1500 (Boiler & Turbine Controller)",
                "ip": "192.168.1.100",
                "protocol": "Siemens S7 Protocol / PROFINET",
                "rack": 0,
                "slot": 1,
                "status": "Connected",
                "scan_time_ms": 3.8,
                "packets_sec": 240,
                "tags": [
                    {"address": "DB10.CBD0", "name": "Boiler_Temp_PV", "type": "REAL", "raw_val": 545.2},
                    {"address": "DB10.CBD4", "name": "Boiler_Press_PV", "type": "REAL", "raw_val": 172.5},
                    {"address": "DB12.CBD0", "name": "Turbine_Speed_RPM", "type": "DINT", "raw_val": 3000},
                    {"address": "DB12.CBD4", "name": "Turbine_Vib_RMS", "type": "REAL", "raw_val": 1.15},
                    {"address": "Q0.0", "name": "Main_Steam_Valve_Cmd", "type": "BOOL", "raw_val": True},
                    {"address": "I0.1", "name": "Emergency_Trip_Input", "type": "BOOL", "raw_val": False}
                ]
            },
            "PLC_MODBUS_SCHNEIDER": {
                "name": "Schneider Modicon M340 (Feed Water System)",
                "ip": "192.168.1.102",
                "protocol": "Modbus TCP",
                "port": 502,
                "status": "Connected",
                "scan_time_ms": 5.2,
                "packets_sec": 180,
                "tags": [
                    {"address": "40001", "name": "Pump_A_Pressure_Bar", "type": "Holding Register", "raw_val": 195},
                    {"address": "40002", "name": "Pump_B_Pressure_Bar", "type": "Holding Register", "raw_val": 194},
                    {"address": "00001", "name": "Pump_A_Start_Coil", "type": "Coil", "raw_val": True},
                    {"address": "10001", "name": "High_Water_Level_DI", "type": "Discrete Input", "raw_val": False}
                ]
            },
            "OPCUA_SERVER_KEPWARE": {
                "name": "Kepware KEPServerEX (Plant OPC UA Gateway)",
                "ip": "opc.tcp://192.168.1.120:4840",
                "protocol": "OPC UA (Binary TCP / Security: Basic256Sha256)",
                "status": "Connected",
                "scan_time_ms": 2.4,
                "packets_sec": 450,
                "tags": [
                    {"node_id": "ns=2;s=ThermalPlant.Generator.ActivePowerMW", "name": "Gen_Active_MW", "type": "Double", "raw_val": 492.5},
                    {"node_id": "ns=2;s=ThermalPlant.Generator.GridFrequency", "name": "Grid_Frequency_Hz", "type": "Double", "raw_val": 50.00},
                    {"node_id": "ns=2;s=ThermalPlant.Generator.PowerFactor", "name": "Power_Factor", "type": "Float", "raw_val": 0.951}
                ]
            },
            "MQTT_IOT_GATEWAY": {
                "name": "Industrial ESP32 Vibration & Temp Mesh",
                "ip": "mqtt://192.168.1.150:1883",
                "protocol": "MQTT v5.0 (QoS 1)",
                "status": "Connected",
                "scan_time_ms": 8.1,
                "packets_sec": 95,
                "tags": [
                    {"topic": "telemetry/vibration/bearing_1", "name": "Bearing1_Accel_g", "type": "JSON", "raw_val": 0.12},
                    {"topic": "telemetry/vibration/bearing_2", "name": "Bearing2_Accel_g", "type": "JSON", "raw_val": 0.14}
                ]
            }
        }

    def poll_all_tags(self, physics_data):
        """Update register raw values with physical simulation stream."""
        # Update Siemens S7 tags
        s7 = self.devices["PLC_SIEMENS_S7_1500"]
        s7["tags"][0]["raw_val"] = physics_data["boiler_temp"]
        s7["tags"][1]["raw_val"] = physics_data["boiler_pressure"]
        s7["tags"][2]["raw_val"] = int(physics_data["turbine_rpm"])
        s7["tags"][3]["raw_val"] = physics_data["turbine_vibration"]
        s7["tags"][5]["raw_val"] = physics_data["turbine_trip"]
        s7["scan_time_ms"] = round(3.5 + random.uniform(-0.4, 0.6), 2)

        # Update Modbus tags
        mb = self.devices["PLC_MODBUS_SCHNEIDER"]
        mb["tags"][0]["raw_val"] = int(physics_data["feed_pump_pressure"])
        mb["tags"][2]["raw_val"] = physics_data["feed_pump_a_active"]
        mb["scan_time_ms"] = round(5.0 + random.uniform(-0.5, 0.8), 2)

        # Update OPC UA tags
        opc = self.devices["OPCUA_SERVER_KEPWARE"]
        opc["tags"][0]["raw_val"] = physics_data["generator_mw"]
        opc["tags"][1]["raw_val"] = physics_data["generator_freq"]
        opc["tags"][2]["raw_val"] = physics_data["power_factor"]
        opc["scan_time_ms"] = round(2.2 + random.uniform(-0.3, 0.4), 2)

        return self.devices
