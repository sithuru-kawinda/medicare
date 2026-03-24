import { useState } from "react";
import { SectionHeader } from "../../common/SectionHeader";
import { Badge, StatusBadge } from "../../common/Badge";
import { Icon } from "../../common/Icon";
import { PATHS } from "../../common/Icon";
import { Modal } from "../../common/Modal";
import { STAFF_DATA, VEHICLE_DATA, VISIT_DATA } from "../../../data/mockData";

export const FleetModule = () => {
  const [tab, setTab] = useState("staff");
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [showVehicleModal, setShowVehicleModal] = useState(false);
  const [showVisitModal, setShowVisitModal] = useState(false);
  const [staffList, setStaffList] = useState(STAFF_DATA);
  const [vehicleList, setVehicleList] = useState(VEHICLE_DATA);
  const [visitList, setVisitList] = useState(VISIT_DATA);
  
  // Form states
  const [newStaff, setNewStaff] = useState({ name: "", role: "Doctor", status: "active", phone: "" });
  const [newVehicle, setNewVehicle] = useState({ reg: "", type: "Medical Van", driver: "", status: "available", loc: "Base" });
  const [newVisit, setNewVisit] = useState({ patient: "", address: "", team: "", time: "", status: "scheduled", vehicle: "" });

  const handleAddStaff = () => {
    if (newStaff.name && newStaff.phone) {
      const newId = staffList.length + 1;
      setStaffList([...staffList, { ...newStaff, id: newId, visits: 0 }]);
      setShowStaffModal(false);
      setNewStaff({ name: "", role: "Doctor", status: "active", phone: "" });
    }
  };

  const handleAddVehicle = () => {
    if (newVehicle.reg && newVehicle.driver) {
      const newId = vehicleList.length + 1;
      setVehicleList([...vehicleList, { ...newVehicle, id: newId }]);
      setShowVehicleModal(false);
      setNewVehicle({ reg: "", type: "Medical Van", driver: "", status: "available", loc: "Base" });
    }
  };

  const handleAddVisit = () => {
    if (newVisit.patient && newVisit.address) {
      const newId = visitList.length + 1;
      setVisitList([...visitList, { ...newVisit, id: newId }]);
      setShowVisitModal(false);
      setNewVisit({ patient: "", address: "", team: "", time: "", status: "scheduled", vehicle: "" });
    }
  };

  const TabButton = ({ id, label }) => (
    <button 
      onClick={() => setTab(id)} 
      style={{ 
        padding: "clamp(8px, 2vw, 10px) clamp(20px, 4vw, 28px)", 
        borderRadius: 10, 
        border: "none", 
        cursor: "pointer", 
        fontSize: "clamp(13px, 3vw, 14px)", 
        fontWeight: 600, 
        background: tab === id ? "#3b82f6" : "transparent", 
        color: tab === id ? "white" : "var(--text-secondary)"
      }}>
      {label}
    </button>
  );
  
  return (
    <div>
      <h2 style={{ 
        fontFamily: "var(--font-display)", 
        fontSize: "clamp(20px, 5vw, 24px)", 
        fontWeight: 800, 
        marginBottom: "clamp(16px, 4vh, 20px)", 
        color: "var(--text-primary)" 
      }}>
        Admin & Fleet Management
      </h2>
      
      <div style={{ 
        display: "flex", 
        gap: 8, 
        background: "var(--bg-tertiary)", 
        borderRadius: 12, 
        padding: 6, 
        width: "fit-content", 
        marginBottom: "clamp(20px, 4vh, 24px)",
        flexWrap: "wrap"
      }}>
        <TabButton id="staff" label="Staff" />
        <TabButton id="vehicles" label="Vehicles" />
        <TabButton id="visits" label="Visits" />
      </div>

      {/* Staff Tab */}
      {tab === "staff" && (
        <div className="card" style={{ overflowX: "auto" }}>
          <SectionHeader 
            title="Staff Management" 
            action="Add Staff" 
            onAction={() => setShowStaffModal(true)}
          />
          <table style={{ minWidth: 500, width: "100%" }}>
            <thead>
              <tr>
                <th>Name</th><th>Role</th><th>Status</th><th>Visits</th><th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {staffList.map(s => (
                <tr key={s.id}>
                  <td style={{ fontWeight: 500 }}>{s.name}</td>
                  <td><Badge color="gray">{s.role}</Badge></td>
                  <td><StatusBadge status={s.status} /></td>
                  <td style={{ color: "#3b82f6", fontWeight: 700 }}>{s.visits}</td>
                  <td style={{ fontFamily: "monospace", fontSize: 12 }}>{s.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Vehicles Tab */}
      {tab === "vehicles" && (
        <div className="card" style={{ overflowX: "auto" }}>
          <SectionHeader 
            title="Vehicle Fleet" 
            action="Register Vehicle" 
            onAction={() => setShowVehicleModal(true)}
          />
          <table style={{ minWidth: 500, width: "100%" }}>
            <thead>
              <tr>
                <th>Registration</th><th>Type</th><th>Driver</th><th>Status</th><th>Location</th>
              </tr>
            </thead>
            <tbody>
              {vehicleList.map(v => (
                <tr key={v.id}>
                  <td style={{ fontFamily: "monospace", fontWeight: 700, color: "#3b82f6" }}>{v.reg}</td>
                  <td>{v.type}</td>
                  <td>{v.driver}</td>
                  <td><StatusBadge status={v.status} /></td>
                  <td><Icon path={PATHS.map} size={13} color="var(--text-muted)" /> {v.loc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Visits Tab */}
      {tab === "visits" && (
        <div className="card" style={{ overflowX: "auto" }}>
          <SectionHeader 
            title="Visit Dispatch" 
            action="Book Visit" 
            onAction={() => setShowVisitModal(true)}
          />
          <table style={{ minWidth: 700, width: "100%" }}>
            <thead>
              <tr>
                <th>Patient</th><th>Address</th><th>Team</th><th>Time</th><th>Vehicle</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {visitList.map(v => (
                <tr key={v.id}>
                  <td style={{ fontWeight: 500 }}>{v.patient}</td>
                  <td style={{ fontSize: 12 }}>{v.address}</td>
                  <td>{v.team}</td>
                  <td><Icon path={PATHS.time} size={13} /> {v.time}</td>
                  <td style={{ fontFamily: "monospace", color: "#60a5fa" }}>{v.vehicle}</td>
                  <td><StatusBadge status={v.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Staff Modal */}
      <Modal isOpen={showStaffModal} onClose={() => setShowStaffModal(false)} title="Add New Staff Member">
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Full Name *</label>
            <input
              type="text"
              placeholder="Dr. John Doe"
              value={newStaff.name}
              onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
              style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }}
            />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Role *</label>
            <select
              value={newStaff.role}
              onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })}
              style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }}
            >
              <option>Doctor</option><option>Nurse</option><option>Driver</option><option>Admin</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Phone Number *</label>
            <input
              type="tel"
              placeholder="077-123-4567"
              value={newStaff.phone}
              onChange={(e) => setNewStaff({ ...newStaff, phone: e.target.value })}
              style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }}
            />
          </div>
          <button
            onClick={handleAddStaff}
            style={{
              background: "linear-gradient(135deg, #3b82f6, #60a5fa)",
              color: "white",
              border: "none",
              padding: "12px",
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              marginTop: 8
            }}
          >
            Add Staff Member
          </button>
        </div>
      </Modal>

      {/* Register Vehicle Modal */}
      <Modal isOpen={showVehicleModal} onClose={() => setShowVehicleModal(false)} title="Register New Vehicle">
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Registration Number *</label>
            <input
              type="text"
              placeholder="WP-CAP-1234"
              value={newVehicle.reg}
              onChange={(e) => setNewVehicle({ ...newVehicle, reg: e.target.value })}
              style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }}
            />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Vehicle Type</label>
            <select
              value={newVehicle.type}
              onChange={(e) => setNewVehicle({ ...newVehicle, type: e.target.value })}
              style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }}
            >
              <option>Medical Van</option><option>Ambulance</option><option>Car</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Driver Name *</label>
            <input
              type="text"
              placeholder="Driver Name"
              value={newVehicle.driver}
              onChange={(e) => setNewVehicle({ ...newVehicle, driver: e.target.value })}
              style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }}
            />
          </div>
          <button
            onClick={handleAddVehicle}
            style={{
              background: "linear-gradient(135deg, #3b82f6, #60a5fa)",
              color: "white",
              border: "none",
              padding: "12px",
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              marginTop: 8
            }}
          >
            Register Vehicle
          </button>
        </div>
      </Modal>

      {/* Book Visit Modal */}
      <Modal isOpen={showVisitModal} onClose={() => setShowVisitModal(false)} title="Book New Visit" size="lg">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Patient Name *</label>
            <input
              type="text"
              placeholder="Full Name"
              value={newVisit.patient}
              onChange={(e) => setNewVisit({ ...newVisit, patient: e.target.value })}
              style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }}
            />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Address *</label>
            <input
              type="text"
              placeholder="Full Address"
              value={newVisit.address}
              onChange={(e) => setNewVisit({ ...newVisit, address: e.target.value })}
              style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }}
            />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Medical Team</label>
            <input
              type="text"
              placeholder="Dr. Smith + Nurse"
              value={newVisit.team}
              onChange={(e) => setNewVisit({ ...newVisit, team: e.target.value })}
              style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }}
            />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Visit Time</label>
            <input
              type="time"
              value={newVisit.time}
              onChange={(e) => setNewVisit({ ...newVisit, time: e.target.value })}
              style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }}
            />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Assign Vehicle</label>
            <select
              value={newVisit.vehicle}
              onChange={(e) => setNewVisit({ ...newVisit, vehicle: e.target.value })}
              style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }}
            >
              <option value="">Select Vehicle</option>
              {vehicleList.map(v => <option key={v.id}>{v.reg}</option>)}
            </select>
          </div>
        </div>
        <button
          onClick={handleAddVisit}
          style={{
            width: "100%",
            background: "linear-gradient(135deg, #3b82f6, #60a5fa)",
            color: "white",
            border: "none",
            padding: "12px",
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            marginTop: 20
          }}
        >
          Book Visit
        </button>
      </Modal>
    </div>
  );
};