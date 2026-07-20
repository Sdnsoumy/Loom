import { Pressable, Text, View } from 'react-native';

import type { Task } from '../types/task';

interface TaskListCardProps {
  tasks: Task[];
  onToggleTask: (taskId: string) => void;
  onClearCompleted: () => void;
}

export function TaskListCard({ tasks, onToggleTask, onClearCompleted }: TaskListCardProps) {
  const hasCompletedTasks = tasks.some((task) => task.completed);

  return (
    <View className="rounded-3xl bg-white/85 p-4 dark:bg-slate-800/90">
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-base font-semibold text-slate-800 dark:text-slate-100">Today’s flow</Text>
        <Pressable disabled={!hasCompletedTasks} onPress={onClearCompleted}>
          <Text className={`text-xs ${hasCompletedTasks ? 'text-teal-600 dark:text-teal-300' : 'text-slate-400'}`}>
            Clear done
          </Text>
        </Pressable>
      </View>

      {tasks.length === 0 ? (
        <Text className="rounded-2xl bg-slate-100 p-4 text-sm text-slate-600 dark:bg-slate-700 dark:text-slate-200">
          No pressure — add one tiny win for today.
        </Text>
      ) : (
        <View className="gap-2">
          {tasks.map((task) => (
            <Pressable
              key={task.id}
              onPress={() => onToggleTask(task.id)}
              className="flex-row items-center gap-3 rounded-2xl bg-slate-100 px-3 py-3 dark:bg-slate-700"
            >
              <View
                className={`h-5 w-5 rounded-full border-2 ${task.completed ? 'border-teal-400 bg-teal-400' : 'border-slate-400'}`}
              />
              <View className="flex-1">
                <Text className={`text-sm ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-slate-100'}`}>
                  {task.title}
                </Text>
                <Text className="text-xs capitalize text-slate-500 dark:text-slate-300">{task.category}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}
