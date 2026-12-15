import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ProductTabs } from './ProductTabs';
import { productSections } from './productSections';

afterEach(cleanup);

const panels = Object.fromEntries(
  productSections.map((section) => [section.id, <p key={section.id}>Contenido de {section.title}</p>])
);

function renderTabs(options: { activeId?: string; errorCounts?: Record<string, number>; onChange?: () => void } = {}) {
  const onChange = options.onChange ?? vi.fn();

  render(
    <ProductTabs
      sections={productSections}
      activeId={options.activeId ?? productSections[0].id}
      errorCounts={options.errorCounts ?? {}}
      panels={panels}
      label="Secciones del producto"
      onChange={onChange}
    />
  );

  return { onChange };
}

describe('ProductTabs', () => {
  it('muestra solo el panel seleccionado', () => {
    renderTabs();

    const activePanel = document.querySelector('[data-section-id="identificacion"]');
    const hiddenPanel = document.querySelector('[data-section-id="presentacion"]');

    expect(activePanel?.hasAttribute('hidden')).toBe(false);
    expect(hiddenPanel?.getAttribute('hidden')).toBe('until-found');
  });

  it('mueve el foco con las flechas sin cambiar la selección hasta activar', () => {
    const { onChange } = renderTabs();
    const firstTab = screen.getByRole('tab', { name: /Identificación/ });
    const secondTab = screen.getByRole('tab', { name: /Presentación/ });

    expect(firstTab.getAttribute('aria-selected')).toBe('true');

    fireEvent.keyDown(firstTab, { key: 'ArrowRight' });

    expect(document.activeElement).toBe(secondTab);
    expect(secondTab.getAttribute('aria-selected')).toBe('false');
    expect(onChange).not.toHaveBeenCalled();

    fireEvent.click(secondTab);

    expect(onChange).toHaveBeenCalledWith('presentacion');
  });

  it('sincroniza la pestaña cuando la búsqueda revela un panel oculto', () => {
    const { onChange } = renderTabs();
    const panel = document.querySelector('[data-section-id="medidas"]');

    panel?.dispatchEvent(new Event('beforematch', { bubbles: true }));

    expect(onChange).toHaveBeenCalledWith('medidas');
  });

  it('muestra contadores de error por pestaña', () => {
    renderTabs({ errorCounts: { medidas: 2 } });
    const tab = screen.getByRole('tab', { name: /Medidas y especificaciones/ });

    expect(tab.textContent).toContain('2');
    expect(tab.textContent).toContain('2 errores');
  });
});
