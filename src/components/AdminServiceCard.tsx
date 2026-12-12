import { LuClock3 } from "react-icons/lu";
import { LuTrash2 } from "react-icons/lu";
import StatusBadge from "./StatusBadge";

export default function AdminServiceCard() {
  return (
    <div className="card p-4 flex flex-col lg:flex-row justify-between gap-4">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h2 className="text-subheading font-medium">CORTE (Haircut)</h2>
          <StatusBadge status="active" />
        </div>
        <span className="flex items-center gap-1 text-muted text-sm">
          <LuClock3 size={15} /> 45 min
        </span>
      </div>
      <div className="flex lg:flex-col items-center lg:items-end justify-between gap-3">
        <span className="text-subheading">₱129</span>
        <div className="flex items-center gap-2">
          <button className="btn-outline text-xs hover:bg-neutral-100! hover:text-dark!">
            Hide
          </button>
          <button className="btn-outline text-xs">Edit</button>
          <button className="btn-outline text-xs hover:bg-red-50! text-red-600! border-red-200!">
            <LuTrash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
