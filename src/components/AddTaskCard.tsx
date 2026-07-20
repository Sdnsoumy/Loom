import { useMemo, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import type { TaskCategory } from '../types/task';

interface AddTaskCardProps {
  onAddTask: (title: string, category: TaskCategory) => void;
}

const CATEGORIES: TaskCategory[] = ['routine', 'focus', 'self-care'];

export function AddTaskCard({ onAddTask }: AddTaskCardProps) {
  const [taskTitle, setTaskTitle] = useState('');
  const [category, setCategory] = useState<TaskCategory>('routine');

  const canSubmit = useMemo(() => taskTitle.trim().length > 0, [taskTitle]);

  return (
    <View className="rounded-3xl bg-white/85 p-4 dark:bg-slate-800/90">
      <Text className="text-base font-semibold text-slate-800 dark:text-slate-100">Add a soft goal</Text>
      <TextInput
        value={taskTitle}
        onChangeText={setTaskTitle}
        placeholder="What would feel good to finish today?"
        placeholderTextColor="#94a3b8"
        className="mt-3 rounded-2xl bg-slate-100 px-4 py-3 text-slate-900 dark:bg-slate-700 dark:text-slate-100"
      />

      <View className="mt-3 flex-row flex-wrap gap-2">
        {CATEGORIES.map((item) => {
          const selected = item === category;

          return (
            <Pressable
              key={item}
              onPress={() => setCategory(item)}
              className={`rounded-full px-3 py-1 ${selected ? 'bg-teal-400' : 'bg-slate-200 dark:bg-slate-600'}`}
            >
              <Text className={`text-xs font-medium ${selected ? 'text-slate-900' : 'text-slate-700 dark:text-slate-200'}`}>
                {item}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        onPress={() => {
          if (!canSubmit) {
            return;
          }

          onAddTask(taskTitle, category);
          setTaskTitle('');
        }}
        className={`mt-4 rounded-2xl px-4 py-3 ${canSubmit ? 'bg-slate-900 dark:bg-slate-100' : 'bg-slate-400/70 dark:bg-slate-500/70'}`}
      >
        <Text className={`text-center text-sm font-semibold ${canSubmit ? 'text-white dark:text-slate-900' : 'text-slate-100 dark:text-slate-200'}`}>
          Add task
        </Text>
      </Pressable>
    </View>
  );
}
