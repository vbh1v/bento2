'use client';

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  useSortable,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useProfileStore } from '@/stores/profile-store';
import { api } from '@/lib/api';
import { WidgetRenderer } from '@/components/widgets/widget-renderer';
import type { Widget } from '@/types/profile';

interface SortableWidgetProps {
  widget: Widget;
  username: string;
}

function SortableWidget({ widget, username }: SortableWidgetProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: widget.id || widget._id || '' });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 50 : 'auto' as const,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <WidgetRenderer widget={widget} username={username} />
    </div>
  );
}

interface WidgetGridProps {
  username: string;
}

export function WidgetGrid({ username }: WidgetGridProps) {
  const widgets = useProfileStore((s) => s.widgets);
  const reorderWidgets = useProfileStore((s) => s.reorderWidgets);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = widgets.findIndex(
      (w) => (w.id || w._id) === active.id
    );
    const newIndex = widgets.findIndex(
      (w) => (w.id || w._id) === over.id
    );

    if (oldIndex === -1 || newIndex === -1) return;

    const reordered = [...widgets];
    const [moved] = reordered.splice(oldIndex, 1);
    reordered.splice(newIndex, 0, moved);
    reorderWidgets(reordered);

    try {
      await api.put(`/profile/replace/${username}`, {
        profileDetails: reordered,
      });
    } catch {
      // Revert on failure could be added, but matches original behavior
    }
  };

  const widgetIds = widgets.map((w) => w.id || w._id || '');

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={widgetIds} strategy={rectSortingStrategy}>
        <div className="flex gap-6 xl:gap-[39px] flex-wrap pb-24">
          {widgets.map((widget) => (
            <SortableWidget
              key={widget.id || widget._id}
              widget={widget}
              username={username}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
