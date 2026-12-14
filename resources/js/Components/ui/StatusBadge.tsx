import { Check, X } from 'lucide-react';
import { Badge } from '@/Components/ui/Badge';

export function StatusBadge({ active }: { active: boolean }) {
  return active ? (
    <Badge tone="success">
      <Check className="h-3 w-3" aria-hidden="true" /> Activo
    </Badge>
  ) : (
    <Badge tone="danger">
      <X className="h-3 w-3" aria-hidden="true" /> Inactivo
    </Badge>
  );
}
