import { Activity, AlertTriangle, ScanLine } from "lucide-react";

const alerts = ["External Asset Exposure", "Identity Misconfiguration", "Unpatched Vulnerability"];
const activity = [20, 35, 27, 51, 43, 57, 32, 47, 61, 37, 46, 63, 54, 72, 60, 76, 63, 46, 59, 77, 69, 88, 69, 79, 61, 83, 72, 92];

export default function Telemetry() {
  return (
    <aside className="telemetry" aria-label="Live Attack Surface Telemetry, demostración ilustrativa">
      <div className="telemetry-head">
        <div><span className="telemetry-icon"><ScanLine size={17} /></span><h2>Live Attack Surface Telemetry</h2></div>
        <span className="demo">Illustrative Demo</span>
      </div>
      <div className="telemetry-body">
        <div className="telemetry-label"><span>Attack Surface Overview</span><span className="active"><i /> AI Engine: Active</span></div>
        <div className="risk-chart">
          <div className="risk-score"><span>Risk Score</span><div><strong>64</strong><small>/100</small></div><div className="risk-meter" role="meter" aria-label="Risk Score" aria-valuenow={64} aria-valuemin={0} aria-valuemax={100}><i /></div></div>
          <div className="activity" aria-hidden="true">
            {activity.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
          </div>
        </div>
        <p className="alert-label"><Activity size={14} /> Critical alerts</p>
        <ul className="alert-list">
          {alerts.map((alert) => <li key={alert}><AlertTriangle size={14} /><span>{alert}</span><strong>CRITICAL</strong></li>)}
        </ul>
      </div>
    </aside>
  );
}
