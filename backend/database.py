import datetime
from sqlalchemy import create_engine, Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship

DATABASE_URL = "sqlite:///./scada_platform.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    full_name = Column(String)
    email = Column(String, unique=True)
    hashed_password = Column(String)
    role = Column(String, default="Operator")  # Operator, Shift Engineer, Maintenance Engineer, Electrical Engineer, Instrumentation Engineer, Plant Manager, Admin
    department = Column(String, default="Operations")
    status = Column(String, default="Active")
    last_login = Column(DateTime, default=datetime.datetime.utcnow)

class PLCDevice(Base):
    __tablename__ = "plc_devices"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True)
    ip_address = Column(String)
    port = Column(Integer, default=502)
    protocol = Column(String, default="Modbus TCP") # Modbus TCP, OPC UA, Siemens S7, EtherNet/IP, MQTT
    rack = Column(Integer, default=0)
    slot = Column(Integer, default=1)
    status = Column(String, default="Connected") # Connected, Disconnected, Fault, Warning
    cpu_load = Column(Float, default=12.5)
    memory_usage = Column(Float, default=34.2)
    scan_time_ms = Column(Float, default=4.2)
    packets_per_sec = Column(Integer, default=120)

class Equipment(Base):
    __tablename__ = "equipment"
    id = Column(Integer, primary_key=True, index=True)
    equipment_code = Column(String, unique=True, index=True) # e.g. BLR-01, TRB-01, PMP-01
    name = Column(String)
    category = Column(String) # Boiler, Turbine, Pump, Fan, Generator, Cooling Tower
    location = Column(String)
    status = Column(String, default="Running") # Running, Stopped, Fault, Maintenance, Emergency
    health_score = Column(Float, default=98.5) # 0 to 100%
    running_hours = Column(Float, default=1420.5)
    efficiency = Column(Float, default=94.2)
    maintenance_due_hours = Column(Float, default=240.0)
    last_maintenance = Column(DateTime, default=datetime.datetime.utcnow)

class Sensor(Base):
    __tablename__ = "sensors"
    id = Column(Integer, primary_key=True, index=True)
    sensor_code = Column(String, unique=True, index=True) # e.g. S-TEMP-BLR-01
    name = Column(String)
    equipment_code = Column(String, ForeignKey("equipment.equipment_code"))
    sensor_type = Column(String) # Temperature, Pressure, Flow, Vibration, Level, Current, Voltage, RPM
    unit = Column(String) # °C, Bar, m³/h, mm/s, %, A, V, RPM
    current_value = Column(Float, default=0.0)
    min_threshold = Column(Float, default=0.0)
    max_threshold = Column(Float, default=100.0)
    critical_high = Column(Float, default=120.0)
    status = Column(String, default="Normal") # Normal, Warning, Critical

class Alarm(Base):
    __tablename__ = "alarms"
    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    equipment_code = Column(String)
    sensor_code = Column(String)
    priority = Column(String) # Critical, Warning, Information
    message = Column(String)
    value = Column(Float)
    status = Column(String, default="Active") # Active, Acknowledged, Shelved, Cleared
    acknowledged_by = Column(String, nullable=True)
    acknowledged_time = Column(DateTime, nullable=True)

class MaintenancePrediction(Base):
    __tablename__ = "maintenance_predictions"
    id = Column(Integer, primary_key=True, index=True)
    equipment_code = Column(String, ForeignKey("equipment.equipment_code"))
    rul_hours = Column(Float) # Remaining Useful Life
    failure_probability = Column(Float) # 0 to 1
    predicted_failure_mode = Column(String) # Bearing Wear, Tube Leak, Insulation Breakdown, Cavitation
    risk_level = Column(String) # Low, Medium, High, Critical
    confidence = Column(Float)
    recommendation = Column(Text)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class AuditLog(Base):
    __tablename__ = "audit_logs"
    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    username = Column(String)
    role = Column(String)
    action = Column(String)
    target = Column(String)
    details = Column(String)
    ip_address = Column(String, default="127.0.0.1")

def init_db():
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
