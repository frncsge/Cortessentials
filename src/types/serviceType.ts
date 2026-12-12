export type Service = {
  id: string;
  name: string;
  description: string | null;
  duration_minutes: number;
  price: number;
  is_active: boolean;
  sort_order: number;
  created_at: string;
};

export type ServicePayload = {
  name: string;
  description: string | null;
  duration_minutes: number;
  price: number;
  is_active: boolean;
};
