import Modal from "../../components/Modal";
import { useState } from "react";
import AdminServiceCard from "../../components/AdminServiceCard";

export default function AdminServices() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-heading">Services</h1>
          <span className="text-muted text-sm">3 active · 4 total</span>
        </div>
        <button className="btn-primary text-sm" onClick={() => setIsOpen(true)}>
          + Add Service
        </button>
      </div>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="New Service"
      >
        <div>Hello</div>
      </Modal>

      <AdminServiceCard />
    </div>
  );
}
