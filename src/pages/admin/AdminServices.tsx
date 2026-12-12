import { useEffect, useState } from "react";
import Modal from "../../components/Modal";
import AdminServiceCard from "../../components/AdminServiceCard";
import ServiceForm from "../../components/ServiceForm";
import { supabase } from "../../lib/supabase";
import type { Service, ServicePayload } from "../../types/serviceType";

export default function AdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (!error && data) {
        setServices(data);
      }

      setLoading(false);
    };

    fetchServices();
  }, []);

  const activeCount = services.filter((s) => s.is_active).length;

  const handleOpenAdd = () => {
    setEditingService(null);
    setIsOpen(true);
  };

  const handleOpenEdit = (service: Service) => {
    setEditingService(service);
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
    setEditingService(null);
  };

  const handleSave = async (payload: ServicePayload) => {
    if (editingService) {
      const { data, error } = await supabase
        .from("services")
        .update(payload)
        .eq("id", editingService.id)
        .select()
        .single();

      if (!error && data) {
        setServices((prev) =>
          prev.map((s) => (s.id === editingService.id ? data : s)),
        );
        handleCloseModal();
      }
      return;
    }

    const { data, error } = await supabase
      .from("services")
      .insert(payload)
      .select()
      .single();

    if (!error && data) {
      setServices((prev) => [...prev, data]);
      handleCloseModal();
    }
  };

  const handleToggleActive = async (service: Service) => {
    const nextActive = !service.is_active;

    if (
      !nextActive &&
      !window.confirm(
        `Hide "${service.name}"? Clients won't be able to book it until you activate it again.`,
      )
    ) {
      return;
    }

    const { error } = await supabase
      .from("services")
      .update({ is_active: nextActive })
      .eq("id", service.id);

    if (!error) {
      setServices((prev) =>
        prev.map((s) =>
          s.id === service.id ? { ...s, is_active: nextActive } : s,
        ),
      );
    }
  };

  const handleDelete = async (service: Service) => {
    if (!window.confirm(`Delete "${service.name}"? This cannot be undone.`)) {
      return;
    }

    const { error } = await supabase
      .from("services")
      .delete()
      .eq("id", service.id);

    if (!error) {
      setServices((prev) => prev.filter((s) => s.id !== service.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-heading">Services</h1>
          <span className="text-muted text-sm">
            {activeCount} active · {services.length} total
          </span>
        </div>
        <button className="btn-primary text-sm" onClick={handleOpenAdd}>
          + Add Service
        </button>
      </div>

      <Modal
        isOpen={isOpen}
        onClose={handleCloseModal}
        title={editingService ? "Edit Service" : "New Service"}
      >
        <ServiceForm
          initialValues={editingService}
          onSubmit={handleSave}
          onCancel={handleCloseModal}
        />
      </Modal>

      {loading ? (
        <p className="text-muted text-sm">Loading services...</p>
      ) : services.length === 0 ? (
        <div className="card p-8 text-center text-muted text-sm">
          No services yet.
        </div>
      ) : (
        <div className="space-y-3">
          {services.map((service) => (
            <AdminServiceCard
              key={service.id}
              service={service}
              onEdit={handleOpenEdit}
              onToggleActive={handleToggleActive}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
