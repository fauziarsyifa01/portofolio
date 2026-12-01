import { BarChart3, FileText, Layers3, MapPinned, Monitor, Route } from "lucide-react";
import type { Project } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  const visual = project.image;
  return (
    <div className={cn("project-visual", `visual-${visual}`, className)} aria-hidden="true">
      {visual === "route" && (
        <>
          <div className="visual-map-grid" />
          <svg className="visual-route-svg" viewBox="0 0 480 260" fill="none">
            <path d="M-20 206C56 194 66 109 139 119s72 89 140 63 78-116 218-138" stroke="#d7d8d2" strokeWidth="38" />
            <path d="M4 258C75 226 119 210 161 145s99-47 148-76 103-29 171-68" stroke="#e6e8e1" strokeWidth="23" />
            <path d="M22 226C94 193 96 121 154 127s73 76 137 46 77-93 161-117" stroke="#8c2945" strokeWidth="5" strokeDasharray="8 7" />
            <circle cx="153" cy="127" r="13" fill="white" stroke="#8c2945" strokeWidth="6" />
            <circle cx="291" cy="173" r="13" fill="white" stroke="#8c2945" strokeWidth="6" />
            <circle cx="400" cy="80" r="13" fill="white" stroke="#8c2945" strokeWidth="6" />
          </svg>
          <span className="visual-float-label"><Route size={14} /> Mobility network</span>
        </>
      )}
      {visual === "policy" && (
        <>
          <div className="visual-policy-circle" />
          <div className="visual-paper">
            <div className="visual-paper-kicker">POLICY BRIEF / 2025</div>
            <div className="visual-paper-title">Ruang publik<br />untuk semua.</div>
            <div className="visual-paper-rule" />
            <div className="visual-paper-lines"><i /><i /><i /></div>
            <span className="visual-paper-mark"><FileText size={19} /></span>
          </div>
        </>
      )}
      {visual === "coast" && (
        <>
          <div className="visual-coast-water" />
          <div className="visual-coast-land" />
          <div className="visual-coast-path path-one" />
          <div className="visual-coast-path path-two" />
          <div className="visual-building building-one" /><div className="visual-building building-two" /><div className="visual-building building-three" />
          <span className="visual-float-label"><Layers3 size={14} /> Spatial concept</span>
        </>
      )}
      {visual === "survey" && (
        <>
          <div className="visual-survey-sky" /><div className="visual-survey-building building-a" /><div className="visual-survey-building building-b" /><div className="visual-survey-building building-c" />
          <div className="visual-survey-road" /><div className="visual-survey-crossing" />
          <div className="visual-survey-frame"><span>FIELD NOTE</span><span>YOGYAKARTA · 2024</span></div>
        </>
      )}
      {visual === "chart" && (
        <>
          <div className="visual-chart-card">
            <div className="visual-chart-top"><span>Access overview</span><BarChart3 size={16} /></div>
            <div className="visual-chart-bars"><i style={{ height: "48%" }} /><i style={{ height: "70%" }} /><i style={{ height: "59%" }} /><i style={{ height: "87%" }} /><i style={{ height: "74%" }} /><i style={{ height: "96%" }} /><i style={{ height: "67%" }} /></div>
            <div className="visual-chart-axis"><span>01</span><span>07</span></div>
          </div>
        </>
      )}
      {visual === "system" && (
        <>
          <div className="visual-browser">
            <div className="visual-browser-top"><span className="visual-browser-dots"><i /><i /><i /></span><span>GIS / INFRASTRUCTURE</span></div>
            <div className="visual-browser-body"><div className="visual-browser-sidebar"><i /><i /><i /><i /></div><div className="visual-browser-map"><div className="visual-browser-road" /><span className="pin-one" /><span className="pin-two" /><span className="pin-three" /></div></div>
          </div>
          <span className="visual-float-label"><Monitor size={14} /> GIS portal</span>
        </>
      )}
      <span className="visual-corner-icon">{visual === "route" ? <MapPinned size={16} /> : visual === "chart" ? <BarChart3 size={16} /> : visual === "system" ? <Monitor size={16} /> : <Layers3 size={16} />}</span>
    </div>
  );
}
