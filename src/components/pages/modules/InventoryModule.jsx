import { useState } from "react";
import { SectionHeader } from "../../common/SectionHeader";
import { StatCard } from "../../common/StatCard";
import { Badge } from "../../common/Badge";
import { Icon } from "../../common/Icon";
import { PATHS } from "../../common/Icon";
import { Modal } from "../../common/Modal";
import { MED_DATA } from "../../../data/mockData";

export const InventoryModule = () => {
  const [medicines, setMedicines] = useState(MED_DATA);
  const [showMedicineModal, setShowMedicineModal] = useState(false);
  const [newMedicine, setNewMedicine] = useState({
    name: "", batch: "", expiry: "", warehouse: "", vehicles: "", low: false
  });

  const handleAddMedicine = () => {
    if (newMedicine.name && newMedicine.batch) {
      const newId = medicines.length + 1;
      setMedicines([{
        ...newMedicine,
        id: newId,
        warehouse: Number(newMedicine.warehouse) || 0,
        vehicles: Number(newMedicine.vehicles) || 0,
        low: Number(newMedicine.warehouse) < 50
      }, ...medicines]);
      setShowMedicineModal(false);
      setNewMedicine({ name: "", batch: "", expiry: "", warehouse: "", vehicles: "", low: false });
    }
  };

  const stats = {
    total: medicines.length,
    lowStock: medicines.filter(m => m.low).length,
    expiring: medicines.filter(m => {
      const expiry = new Date(m.expiry);
      const threeMonths = new Date();
      threeMonths.setMonth(threeMonths.getMonth() + 3);
      return expiry <= threeMonths;
    }).length
  };

  return (
    <div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px, 5vw, 24px)", fontWeight: 800, marginBottom: 20, color: "var(--text-primary)" }}>
        Inventory Management
      </h2>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 16, marginBottom: 24 }}>
        <StatCard icon="pill" label="Medicine Types" value={stats.total} color="#8b5cf6" />
        <StatCard icon="alert" label="Low Stock Alerts" value={stats.lowStock} color="#ef4444" />
        <StatCard icon="truck" label="Vehicle Kits" value="2" color="#60a5fa" />
        <StatCard icon="box" label="Expiring Soon" value={stats.expiring} color="#f59e0b" />
      </div>
      
      <div className="card fade-up">
        <SectionHeader title="Medicine Stock" action="Add Medicine" onAction={() => setShowMedicineModal(true)} />
        <div style={{ overflowX: "auto" }}>
          <table style={{ minWidth: 700, width: "100%" }}>
            <thead>
              <tr><th>Medicine</th><th>Batch</th><th>Expiry</th><th>Warehouse</th><th>In Vehicles</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {medicines.map(m => (
                <tr key={m.id}>
                  <td style={{ fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>{m.low && <Icon path={PATHS.alert} size={14} color="#ef4444" />} {m.name}</td>
                  <td style={{ fontFamily: "monospace", fontSize: 12 }}>{m.batch}</td>
                  <td>{m.expiry}</td>
                  <td style={{ color: m.warehouse < 20 ? "#ef4444" : "#3b82f6", fontWeight: 700 }}>{m.warehouse}</td>
                  <td style={{ color: "#60a5fa" }}>{m.vehicles}</td>
                  <td>{m.low ? <Badge color="red">Low Stock</Badge> : <Badge color="blue">OK</Badge>}</td>
                  <td><button style={{ padding: "5px 12px", borderRadius: 8, border: "1px solid #3b82f6", background: "transparent", cursor: "pointer", color: "#3b82f6" }}>Transfer</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Medicine Modal */}
      <Modal isOpen={showMedicineModal} onClose={() => setShowMedicineModal(false)} title="Add New Medicine">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Medicine Name *</label>
            <input type="text" placeholder="Amoxicillin 500mg" value={newMedicine.name} onChange={(e) => setNewMedicine({ ...newMedicine, name: e.target.value })} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Batch Number *</label>
            <input type="text" placeholder="B2024-001" value={newMedicine.batch} onChange={(e) => setNewMedicine({ ...newMedicine, batch: e.target.value })} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Expiry Date</label>
            <input type="month" value={newMedicine.expiry} onChange={(e) => setNewMedicine({ ...newMedicine, expiry: e.target.value })} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Warehouse Stock</label>
            <input type="number" placeholder="450" value={newMedicine.warehouse} onChange={(e) => setNewMedicine({ ...newMedicine, warehouse: e.target.value })} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Vehicle Stock</label>
            <input type="number" placeholder="80" value={newMedicine.vehicles} onChange={(e) => setNewMedicine({ ...newMedicine, vehicles: e.target.value })} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </div>
        </div>
        <button onClick={handleAddMedicine} style={{ width: "100%", background: "linear-gradient(135deg, #3b82f6, #60a5fa)", color: "white", border: "none", padding: "12px", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", marginTop: 20 }}>Add Medicine</button>
      </Modal>
    </div>
  );
};