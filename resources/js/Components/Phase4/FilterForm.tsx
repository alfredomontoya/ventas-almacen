import type { ReactNode } from 'react';
import { Button } from '@/Components/ui/Button';

type Props = {
  children: ReactNode;
  onSubmit: () => void;
  columns?: 4 | 5 | 6;
};

export function FilterForm({ children, onSubmit, columns = 4 }: Props) {
  const layout = {
    4: 'sm:grid-cols-2 lg:grid-cols-4',
    5: 'sm:grid-cols-2 lg:grid-cols-5',
    6: 'sm:grid-cols-2 lg:grid-cols-6'
  }[columns];

  return (
    <form
      className={`mb-4 grid gap-3 ${layout}`}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      {children}
      <div className="flex items-end">
        <Button type="submit" variant="ghost">
          Filtrar
        </Button>
      </div>
    </form>
  );
}
