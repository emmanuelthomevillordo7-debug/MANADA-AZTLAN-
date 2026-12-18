import { useState } from 'react';
import { ASSETS } from '../data/scoutData';
import type { CuadroGroupId, CuadroItem, LobatoFields } from '../types/scout';
import { ddmmyyyyToIso, estimatePaseTropa, getGroupCounts, isoToDdmmyyyy } from '../utils/storage';
import { Icon } from './Icon';
import { ModalShell } from './ModalShell';
import { SafeImage } from './SafeImage';

interface CuadroViewProps {
  items: CuadroItem[];
  fields: LobatoFields;
  onUpdateField: (key: keyof LobatoFields, val: string) => void;
  onToggleItem: (id: string) => void;
  onSetItemDate: (id: string, date: string) => void;
  onGoToHome: () => void;
}

type FilterMode = 'all' | 'pending' | 'done';

export function CuadroView({
  items,
  fields,
  onUpdateField,
  onToggleItem,
  onSetItemDate,
  onGoToHome,
}: CuadroViewProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [search, setSearch] = useState('');
  const [lobatoCollapsed, setLobatoCollapsed] = useState(false);
  const [editingItem, setEditingItem] = useState<CuadroItem | null>(null);
  const [dateInput, setDateInput] = useState('');

  const openDateModal = (e: React.MouseEvent, item: CuadroItem) => {
    e.stopPropagation();
    setEditingItem(item);
    setDateInput(ddmmyyyyToIso(item.date));
  };

  const confirmDate = () => {
    if (editingItem && dateInput) {
      onSetItemDate(editingItem.id, isoToDdmmyyyy(dateInput));
    }
    setEditingItem(null);
  };

  const renderGroupList = (groupId: CuadroGroupId, isGrid = false) => {
    const q = search.trim().toLowerCase();
    let list = items.filter((i) => i.group === groupId);
    if (filter === 'pending') list = list.filter((i) => !i.done);
    if (filter === 'done') list = list.filter((i) => i.done);
    if (q) {
      list = list.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          (i.description && i.description.toLowerCase().includes(q)) ||
          (i.presa && i.presa.toLowerCase().includes(q)),
      );
    }

    if (list.length === 0) {
      return (
        <p className="font-label text-label-md text-light-on-surface-variant px-gutter-xs py-gutter-xs">
          {q
            ? 'Sin coincidencias para esa búsqueda.'
            : filter === 'pending'
            ? 'Sin pruebas pendientes en este bloque.'
            : 'Sin pruebas entregadas aún.'}
        </p>
      );
    }

    return (
      <div className={isGrid ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-sm items-stretch' : 'flex flex-col gap-gutter-sm'}>
        {list.map((item) => (
          <div
            key={item.id}
            className={`w-full rounded-lg p-gutter-sm border flex items-start justify-between gap-gutter-sm transition-colors duration-150 ${
              item.done
                ? 'bg-success-container/45 border-success text-light-on-surface'
                : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface hover:border-light-primary'
            }`}
          >
            <button
              type="button"
              onClick={() => onToggleItem(item.id)}
              className="flex-1 min-w-0 text-left flex items-start gap-gutter-xs"
            >
              <Icon
                name={item.done ? 'check_box' : 'check_box_outline_blank'}
                filled={item.done}
                className={`shrink-0 text-xl mt-0.5 ${item.done ? 'text-success' : 'text-light-on-surface-variant'}`}
              />
              <span className="flex flex-col gap-0.5 min-w-0">
                <span className="font-headline text-label-md text-pretty leading-snug">{item.title}</span>
                {item.presa && (
                  <span className="font-label text-xs text-light-tertiary">
                    Presa: {item.presa}
                  </span>
                )}
                {item.description && (
                  <span className="font-body text-xs text-light-on-surface-variant leading-relaxed">
                    {item.description}
                  </span>
                )}
              </span>
            </button>
            <button
              type="button"
              onClick={(e) => openDateModal(e, item)}
              title="Ver detalle y editar fecha de entrega"
              className={`px-gutter-xs py-gutter-xs rounded font-mono text-xs tabular-nums shrink-0 hover:bg-light-surface-container-lowest whitespace-nowrap ${
                item.done ? 'text-on-success-container' : 'text-light-on-surface-variant'
              }`}
            >
              {item.done ? item.date : 'Fecha'}
            </button>
          </div>
        ))}
      </div>
    );
  };

  const countLobato = getGroupCounts(items, ['lobato']);
  const countSelva = getGroupCounts(items, ['seeonee', 'flor-roja']);
  const countLobo = getGroupCounts(items, ['explorador', 'cazador']);
  const countMowgli = getGroupCounts(items, ['mowgli']);
  const doneTotal = items.filter((i) => i.done).length;

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Encabezado Oficial ANSI / PUKEENA */}
      <header className="rounded-xl bg-light-surface-container-lowest border-2 border-light-primary p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
          <span className="px-gutter-md py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-headline text-label-md whitespace-nowrap">
            ¡SIEMPRE LO MEJOR!
          </span>
          <span className="font-label text-label-md text-light-on-surface-variant text-center">
            Asociación Nacional de Scout Independientes A.C. · Región Américas · Sub Comisión de Manada de Lobatos
          </span>
          <span className="px-gutter-md py-gutter-xs rounded-full bg-success-container text-on-success-container font-headline text-label-md whitespace-nowrap">
            TÚ Y YO SOMOS DE LA MISMA SANGRE
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <SafeImage
              src={ASSETS.wolfEmblem}
              alt="Emblema Manada de Lobatos PUKEENA"
              fallbackIcon="pets"
              className="w-16 h-16 rounded-full object-cover border-2 border-sun-gold shrink-0"
            />
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-md md:text-headline-lg text-light-on-primary-container leading-tight">
                Cuadro de Adelanto · Manada de Lobatos
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                PUKEENA · Toca una prueba para marcarla o toca la fecha para editarla.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-primary-container border border-light-outline-variant font-mono text-mono-md tabular-nums whitespace-nowrap">
              {doneTotal} / {items.length} pruebas
            </span>
          </div>
        </div>

        {/* Datos del Lobato */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
          <div className="flex flex-col gap-gutter-xs lg:col-span-2">
            <label htmlFor="f-nombre" className="font-label text-label-md text-light-on-surface-variant">
              Cuadro de Adelanto de:
            </label>
            <input
              id="f-nombre"
              type="text"
              value={fields.nombre}
              onChange={(e) => onUpdateField('nombre', e.target.value)}
              className="min-h-[48px] px-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/30"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs lg:col-span-2">
            <label htmlFor="f-grupo" className="font-label text-label-md text-light-on-surface-variant">
              Grupo:
            </label>
            <input
              id="f-grupo"
              type="text"
              value={fields.grupo}
              onChange={(e) => onUpdateField('grupo', e.target.value)}
              className="min-h-[48px] px-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/30"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="f-ingreso" className="font-label text-label-md text-light-on-surface-variant">
              Ingreso
            </label>
            <input
              id="f-ingreso"
              type="text"
              value={fields.ingreso}
              onChange={(e) => onUpdateField('ingreso', e.target.value)}
              className="min-h-[48px] px-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-label-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="f-nacimiento" className="font-label text-label-md text-light-on-surface-variant">
              Nacimiento
            </label>
            <input
              id="f-nacimiento"
              type="text"
              value={fields.nacimiento}
              onChange={(e) => onUpdateField('nacimiento', e.target.value)}
              className="min-h-[48px] px-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-label-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="f-telefono" className="font-label text-label-md text-light-on-surface-variant">
              Teléfono
            </label>
            <input
              id="f-telefono"
              type="text"
              value={fields.telefono}
              onChange={(e) => onUpdateField('telefono', e.target.value)}
              className="min-h-[48px] px-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-label-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
            />
          </div>
        </div>

        {/* Barra de Filtros y Búsqueda */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
          <div className="flex flex-wrap items-center gap-gutter-xs">
            {(
              [
                { id: 'all', label: 'Todas' },
                { id: 'pending', label: 'Pendientes' },
                { id: 'done', label: 'Entregadas' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`min-h-[40px] px-gutter-md rounded-full font-label text-label-md border transition-transform duration-150 active:scale-95 whitespace-nowrap ${
                  filter === opt.id
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar reto o presa..."
            className="min-h-[42px] sm:w-64 px-gutter-md rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-sm focus:outline-none focus:border-light-primary"
          />
          <button
            type="button"
            onClick={onGoToHome}
            className="font-label text-label-md text-light-tertiary hover:underline inline-flex items-center gap-gutter-xs whitespace-nowrap"
          >
            <Icon name="sync" className="text-lg" />
            <span>Sincronizado con el Recorrido del Lobato</span>
          </button>
        </div>
      </header>

      {/* BLOQUE SUPERIOR: Recorrido para ser Lobato (3 columnas internas, colapsable) */}
      <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md shadow-sm flex flex-col gap-gutter-md">
        <div className="rounded-lg bg-light-primary text-light-on-primary p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex flex-col">
            <h2 className="font-headline text-title-lg">Recorrido para ser Lobato</h2>
            <span className="font-label text-label-md">Ingreso y Promesa · {countLobato.total} pruebas</span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <span className="font-mono text-mono-md tabular-nums">
              {countLobato.done}/{countLobato.total}
            </span>
            <button
              type="button"
              onClick={() => setLobatoCollapsed((prev) => !prev)}
              className="no-print min-h-[40px] px-gutter-md rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md inline-flex items-center gap-gutter-xs whitespace-nowrap"
            >
              <Icon name={lobatoCollapsed ? 'expand_more' : 'expand_less'} />
              <span>{lobatoCollapsed ? 'Mostrar' : 'Ocultar'}</span>
            </button>
          </div>
        </div>
        {!lobatoCollapsed && renderGroupList('lobato', true)}
      </section>

      {/* FILA DE 3 COLUMNAS EQUILIBRADAS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md items-start">
        {/* COLUMNA 1: Recorrido de la Selva (Primera Estrella) */}
        <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md shadow-sm flex flex-col gap-gutter-md">
          <div className="rounded-lg bg-light-secondary text-light-on-secondary p-gutter-md flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col">
              <h2 className="font-headline text-title-lg">Recorrido de la Selva</h2>
              <span className="font-label text-label-md">Primera Estrella</span>
            </div>
            <span className="font-mono text-mono-md tabular-nums">
              {countSelva.done}/{countSelva.total}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-label-lg text-light-on-primary-container px-gutter-xs">Seeonee</h3>
            {renderGroupList('seeonee')}
          </div>

          <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
            <h3 className="font-headline text-label-lg text-light-secondary px-gutter-xs">Flor Roja</h3>
            {renderGroupList('flor-roja')}
          </div>
        </section>

        {/* COLUMNA 2: Recorrido del Lobo (Segunda Estrella) */}
        <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md shadow-sm flex flex-col gap-gutter-md">
          <div className="rounded-lg bg-light-tertiary text-light-on-tertiary p-gutter-md flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col">
              <h2 className="font-headline text-title-lg">Recorrido del Lobo</h2>
              <span className="font-label text-label-md">Segunda Estrella</span>
            </div>
            <span className="font-mono text-mono-md tabular-nums">
              {countLobo.done}/{countLobo.total}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-label-lg text-light-tertiary px-gutter-xs">Lobo Explorador</h3>
            {renderGroupList('explorador')}
          </div>

          <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
            <h3 className="font-headline text-label-lg text-light-tertiary px-gutter-xs">Lobo Cazador</h3>
            {renderGroupList('cazador')}
          </div>
        </section>

        {/* COLUMNA 3: Recorrido de Mowgli + Insignia Terminal */}
        <div className="flex flex-col gap-gutter-md">
          <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md shadow-sm flex flex-col gap-gutter-md">
            <div className="rounded-lg bg-light-primary text-light-on-primary p-gutter-md flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col">
                <h2 className="font-headline text-title-lg">Recorrido de Mowgli</h2>
                <span className="font-label text-label-md">Especialidades</span>
              </div>
              <span className="font-mono text-mono-md tabular-nums">
                {countMowgli.done}/{countMowgli.total}
              </span>
            </div>
            {renderGroupList('mowgli')}
          </section>

          <section className="rounded-xl bg-light-surface-container-lowest border-2 border-sun-gold p-gutter-md shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col">
                <span className="font-label text-label-md text-light-secondary">Insignia Terminal</span>
                <h2 className="font-headline text-title-lg text-light-on-surface">Lobo Rampante</h2>
              </div>
              <span className="w-12 h-12 rounded-full bg-warning-container text-on-warning-container inline-flex items-center justify-center shrink-0">
                <Icon name="workspace_premium" filled className="text-2xl" />
              </span>
            </div>

            {renderGroupList('terminal')}

            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant">Pase a Tropa:</span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {fields.paseTropa?.trim() || estimatePaseTropa(fields.nacimiento) || 'Por definir'}
              </span>
            </div>
          </section>
        </div>
      </div>

      {/* Modal para editar fecha de entrega */}
      <ModalShell open={Boolean(editingItem)} onClose={() => setEditingItem(null)} maxWidth="max-w-sm">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-lg text-light-on-primary-container">Fecha de entrega</h3>
              <p className="font-headline text-label-lg text-light-on-surface">{editingItem?.title}</p>
              {editingItem?.presa && (
                <span className="font-label text-xs text-light-tertiary">
                  Presa: {editingItem.presa}
                </span>
              )}
              {editingItem?.description && (
                <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                  {editingItem.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setEditingItem(null)}
              aria-label="Cerrar"
              className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full bg-light-surface-container text-light-on-surface shrink-0"
            >
              <Icon name="close" />
            </button>
          </div>
          <input
            type="date"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            className="min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface"
          />
          <div className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={() => setEditingItem(null)}
              className="min-h-[48px] px-gutter-lg rounded-full bg-light-surface-container text-light-on-surface font-headline text-label-lg"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={confirmDate}
              className="min-h-[48px] px-gutter-lg rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg"
            >
              Guardar
            </button>
          </div>
        </div>
      </ModalShell>
    </div>
  );
}
