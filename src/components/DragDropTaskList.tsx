/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import TaskCard from './TaskCard';
import { Task } from '../types';
import { ThemeAccent } from '../themes';
import { GripVertical } from 'lucide-react';

interface SortableItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStartFocus?: (task: Task) => void;
  isDark: boolean;
  currentThemeId?: ThemeAccent;
}

const SortableTaskItem: React.FC<SortableItemProps> = ({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
  onStartFocus,
  isDark,
  currentThemeId,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="relative group">
      <motion.div
        animate={{
          scale: isDragging ? 1.03 : 1,
          rotate: isDragging ? 2 : 0,
          boxShadow: isDragging ? '0 20px 30px -10px rgba(0,0,0,0.5)' : 'none',
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        <div
          {...attributes}
          {...listeners}
          className={`absolute left-2 top-1/2 -translate-y-1/2 z-20 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing ${
            isDark ? 'bg-slate-800/80 text-slate-400 hover:text-white' : 'bg-slate-200/80 text-slate-600 hover:text-black'
          }`}
          title="Drag to reorder task"
        >
          <GripVertical className="w-4 h-4" />
        </div>

        <TaskCard
          task={task}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
          onStartFocus={onStartFocus}
          isDark={isDark}
          currentThemeId={currentThemeId}
        />
      </motion.div>
    </div>
  );
};

interface DragDropTaskListProps {
  tasks: Task[];
  onReorder: (reorderedTasks: Task[]) => void;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStartFocus?: (task: Task) => void;
  isDark: boolean;
  currentThemeId?: ThemeAccent;
}

export default function DragDropTaskList({
  tasks,
  onReorder,
  onToggleComplete,
  onEdit,
  onDelete,
  onStartFocus,
  isDark,
  currentThemeId,
}: DragDropTaskListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = tasks.findIndex((t) => t.id === active.id);
      const newIndex = tasks.findIndex((t) => t.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        const reordered = arrayMove(tasks, oldIndex, newIndex);
        onReorder(reordered);
      }
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-3">
          {tasks.map((task) => (
            <SortableTaskItem
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onEdit={onEdit}
              onDelete={onDelete}
              onStartFocus={onStartFocus}
              isDark={isDark}
              currentThemeId={currentThemeId}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
