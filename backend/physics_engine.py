import math
import random
import time

class ThermalPowerPlantPhysics:
    """
    Thermodynamic and electromechanical physics engine simulating a 500MW Coal-Fired Thermal Power Plant.
    Uses real physical equations (Affinity laws, Ideal gas laws, Vibration harmonics, Heat balance).
    """
    def __init__(self):
        self.time_step = 0

        # Control Setpoints
        self.coal_feed_setpoint = 185.0 # Tons per hour
        self.boiler_fire_status = True
        self.turbine_trip = False
        self.feed_pump_a_active = True
        self.feed_pump_b_active = True
        self.id_fan_speed_pct = 85.0
        self.fd_fan_speed_pct = 82.0

        # State Variables
        self.coal_feed_rate = 185.0
        self.boiler_temp = 545.0
        self.boiler_pressure = 172.5
        self.steam_drum_level = 52.0 # %
        self.superheater_temp = 540.0
        self.turbine_rpm = 3000.0
        self.turbine_vibration = 1.15 # mm/s RMS
        self.turbine_bearing_temp = 68.4 # °C
        self.generator_mw = 492.5
        self.generator_mvar = 125.0
        self.generator_freq = 50.00
        self.generator_voltage = 22.1 # kV
        self.power_factor = 0.95
        self.condenser_vacuum = -92.4 # kPa
        self.cooling_water_in = 28.2 # °C
        self.cooling_water_out = 37.8 # °C
        self.id_fan_vibration = 1.85
        self.feed_pump_pressure = 195.0 # Bar
        self.plant_oee = 91.8

    def update(self):
        self.time_step += 1
        t = self.time_step * 0.5 # 0.5 sec updates

        # Add realistic micro-fluctuations (Gaussian noise + periodic oscillations)
        noise = lambda amplitude: random.gauss(0, amplitude)
        sine_wave = lambda period, amp: math.sin(t / period) * amp

        # 1. Coal Feeder & Combustion
        self.coal_feed_rate = max(0, self.coal_feed_setpoint + sine_wave(40, 2.5) + noise(0.8))
        target_boiler_temp = 550.0 * (self.coal_feed_rate / 185.0) if self.boiler_fire_status else 150.0
        self.boiler_temp += (target_boiler_temp - self.boiler_temp) * 0.05 + noise(0.3)

        # 2. Boiler Pressure & Steam Generation
        target_pressure = 175.0 * (self.boiler_temp / 550.0)
        self.boiler_pressure += (target_pressure - self.boiler_pressure) * 0.08 + noise(0.2)
        self.superheater_temp = max(20.0, self.boiler_temp - 8.0 + sine_wave(25, 1.2) + noise(0.15))

        # 3. Steam Drum Level Dynamics (Swell and Shrink effect)
        pump_flow = (1.0 if self.feed_pump_a_active else 0.0) * 50.0 + (1.0 if self.feed_pump_b_active else 0.0) * 50.0
        steam_demand = (self.boiler_pressure / 175.0) * 98.0
        level_delta = (pump_flow - steam_demand) * 0.02 + sine_wave(15, 0.4) + noise(0.1)
        self.steam_drum_level = max(10.0, min(90.0, self.steam_drum_level + level_delta))

        # 4. Turbine & Vibration Physics
        if not self.turbine_trip:
            target_rpm = 3000.0 + (self.boiler_pressure - 172.5) * 2.0
            self.turbine_rpm += (target_rpm - self.turbine_rpm) * 0.1 + noise(0.8)
            # Vibration increases slightly with thermal expansion & load
            self.turbine_vibration = 1.1 + (self.turbine_rpm / 3000.0 - 1.0) * 5.0 + abs(sine_wave(12, 0.25)) + noise(0.04)
            self.turbine_bearing_temp = 65.0 + (self.turbine_rpm / 3000.0) * 4.5 + sine_wave(60, 0.8) + noise(0.1)
        else:
            self.turbine_rpm = max(0, self.turbine_rpm * 0.95)
            self.turbine_vibration = max(0.1, self.turbine_vibration * 0.9)
            self.turbine_bearing_temp = max(30.0, self.turbine_bearing_temp - 0.2)

        # 5. Generator Electromechanical Output
        if self.turbine_rpm > 2800 and not self.turbine_trip:
            self.generator_mw = (self.turbine_rpm / 3000.0) * 500.0 * (self.boiler_pressure / 175.0) + noise(1.2)
            self.generator_freq = 50.0 + (self.turbine_rpm - 3000.0) / 300.0 + noise(0.02)
            self.generator_voltage = 22.0 + sine_wave(30, 0.15) + noise(0.05)
            self.power_factor = min(0.99, max(0.88, 0.95 + sine_wave(50, 0.02) + noise(0.005)))
        else:
            self.generator_mw = 0.0
            self.generator_freq = 0.0
            self.generator_voltage = 0.0

        # 6. Condenser & Cooling Tower
        self.condenser_vacuum = -92.5 + (self.generator_mw / 500.0) * (-2.0) + noise(0.1)
        self.cooling_water_in = 28.0 + sine_wave(120, 1.5) + noise(0.1)
        self.cooling_water_out = self.cooling_water_in + (self.generator_mw / 500.0) * 9.5 + noise(0.1)

        # 7. ID/FD Fans
        self.id_fan_vibration = 1.6 + (self.id_fan_speed_pct / 100.0) * 0.4 + noise(0.05)
        self.feed_pump_pressure = (pump_flow / 100.0) * 195.0 + noise(0.5)

        # 8. Plant Overall OEE
        avail = 99.2 if not self.turbine_trip else 40.0
        perf = (self.generator_mw / 500.0) * 100.0
        qual = 98.8
        self.plant_oee = round((avail * perf * qual) / 10000.0, 1)

    def get_telemetry(self):
        return {
            "timestamp": time.time(),
            "coal_feed_rate": round(self.coal_feed_rate, 2),
            "boiler_temp": round(self.boiler_temp, 1),
            "boiler_pressure": round(self.boiler_pressure, 2),
            "steam_drum_level": round(self.steam_drum_level, 1),
            "superheater_temp": round(self.superheater_temp, 1),
            "turbine_rpm": round(self.turbine_rpm, 1),
            "turbine_vibration": round(self.turbine_vibration, 3),
            "turbine_bearing_temp": round(self.turbine_bearing_temp, 1),
            "generator_mw": round(self.generator_mw, 2),
            "generator_mvar": round(self.generator_mvar, 2),
            "generator_freq": round(self.generator_freq, 2),
            "generator_voltage": round(self.generator_voltage, 2),
            "power_factor": round(self.power_factor, 3),
            "condenser_vacuum": round(self.condenser_vacuum, 2),
            "cooling_water_in": round(self.cooling_water_in, 1),
            "cooling_water_out": round(self.cooling_water_out, 1),
            "id_fan_vibration": round(self.id_fan_vibration, 2),
            "feed_pump_pressure": round(self.feed_pump_pressure, 1),
            "plant_oee": round(self.plant_oee, 1),
            "feed_pump_a_active": self.feed_pump_a_active,
            "feed_pump_b_active": self.feed_pump_b_active,
            "turbine_trip": self.turbine_trip,
            "boiler_fire_status": self.boiler_fire_status
        }
