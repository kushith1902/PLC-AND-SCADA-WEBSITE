import os
import datetime

class IndustrialReportGenerator:
    """
    Generates industrial compliance shift reports, energy efficiency audits,
    and equipment maintenance logs in PDF and CSV formats.
    """
    @staticmethod
    def generate_csv_report(report_type="Daily_Shift"):
        now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        headers = ["Timestamp", "Equipment_Code", "Equipment_Name", "Parameter", "Value", "Unit", "Status"]
        rows = [
            [now, "BLR-01", "Boiler Unit Alpha", "Boiler Pressure", "172.5", "Bar", "Normal"],
            [now, "BLR-01", "Boiler Unit Alpha", "Boiler Temperature", "545.2", "°C", "Normal"],
            [now, "TRB-01", "Steam Turbine 01", "Turbine Speed", "3000", "RPM", "Normal"],
            [now, "TRB-01", "Steam Turbine 01", "Bearing Vibration", "1.15", "mm/s", "Normal"],
            [now, "GEN-01", "Generator 500MW", "Active Power Output", "492.5", "MW", "Normal"],
            [now, "GEN-01", "Generator 500MW", "Grid Frequency", "50.00", "Hz", "Normal"],
            [now, "PMP-01A", "Feed Water Pump A", "Discharge Pressure", "195.0", "Bar", "Normal"],
            [now, "FAN-ID-02", "ID Fan 02", "Vibration RMS", "1.85", "mm/s", "Warning"]
        ]

        csv_content = ",".join(headers) + "\n"
        for row in rows:
            csv_content += ",".join(row) + "\n"
        return csv_content

    @staticmethod
    def generate_html_pdf_report(report_type="Shift_Log"):
        now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {{ font-family: Arial, sans-serif; background: #0b1120; color: #f8fafc; padding: 20px; }}
                h1 {{ color: #2563eb; border-bottom: 2px solid #334155; padding-bottom: 10px; }}
                table {{ width: 100%; border-collapse: collapse; margin-top: 20px; }}
                th, td {{ border: 1px solid #334155; padding: 10px; text-align: left; }}
                th {{ background: #1e293b; color: #38bdf8; }}
                tr:nth-child(even) {{ background: #111827; }}
                .badge-success {{ color: #22c55e; font-weight: bold; }}
                .badge-warning {{ color: #f59e0b; font-weight: bold; }}
            </style>
        </head>
        <body>
            <h1>Industrial Smart PLC & SCADA Monitoring Report</h1>
            <p><strong>Report Type:</strong> {report_type}</p>
            <p><strong>Generated At:</strong> {now}</p>
            <p><strong>Plant Location:</strong> Thermal Power Station Unit 1 (500 MW)</p>

            <h2>1. Plant KPI Summary</h2>
            <table>
                <tr><th>Metric</th><th>Value</th><th>Target</th><th>Status</th></tr>
                <tr><td>Active Power Output</td><td>492.5 MW</td><td>500.0 MW</td><td class="badge-success">Optimal</td></tr>
                <tr><td>Boiler Heat Efficiency</td><td>94.2 %</td><td>93.5 %</td><td class="badge-success">Optimal</td></tr>
                <tr><td>Plant Overall OEE</td><td>91.8 %</td><td>90.0 %</td><td class="badge-success">Optimal</td></tr>
                <tr><td>Specific Coal Consumption</td><td>0.54 kg/kWh</td><td>0.55 kg/kWh</td><td class="badge-success">Optimal</td></tr>
            </table>

            <h2>2. Equipment Diagnostic & Maintenance Log</h2>
            <table>
                <tr><th>Equipment</th><th>Health Score</th><th>RUL (Hours)</th><th>Predicted Failure Mode</th><th>Action Required</th></tr>
                <tr><td>Steam Turbine Assembly (TRB-01)</td><td>94.5 %</td><td>1840 hrs</td><td>Bearing Outer Race Defect</td><td>Routine lube oil check</td></tr>
                <tr><td>Boiler Feed Pump A (PMP-01A)</td><td>87.4 %</td><td>640 hrs</td><td>Seal Leakage & Cavitation</td><td class="badge-warning">Schedule seal replacement</td></tr>
                <tr><td>Induced Draft Fan 02 (FAN-ID-02)</td><td>91.0 %</td><td>1250 hrs</td><td>Unbalance & Misalignment</td><td>Balance rotor at outage</td></tr>
            </table>
        </body>
        </html>
        """
        return html_content
