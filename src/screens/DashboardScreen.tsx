import { StatusBar } from 'expo-status-bar';
import { useMemo } from 'react';
import { SafeAreaView, ScrollView, Text, useColorScheme, View } from 'react-native';

import { AddTaskCard } from '../components/AddTaskCard';
import { DayVisualizerCard } from '../components/DayVisualizerCard';
import { TaskListCard } from '../components/TaskListCard';
import { useTaskStore } from '../store/useTaskStore';
import { WidgetPreviewCard } from '../widgets/WidgetPreviewCard';

export function DashboardScreen() {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  const { tasks, addTask, toggleTask, clearCompleted, hasHydrated } = useTaskStore();

  const completedCount = useMemo(() => tasks.filter((task) => task.completed).length, [tasks]);

  if (!hasHydrated) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-slate-50 dark:bg-slate-900">
        <Text className="text-sm text-slate-600 dark:text-slate-300">Loading your day...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-slate-900">
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <View className="mb-5">
          <Text className="text-3xl font-semibold text-slate-900 dark:text-slate-50">Loom</Text>
          <Text className="mt-1 text-sm text-slate-500 dark:text-slate-300">
            A gentle dashboard for your routines and tiny wins.
          </Text>
        </View>

        <View className="mb-4 flex-row gap-3">
          <DayVisualizerCard completedCount={completedCount} totalCount={tasks.length} />
          <WidgetPreviewCard tasksLeft={Math.max(tasks.length - completedCount, 0)} />
        </View>

        <View className="gap-4">
          <AddTaskCard onAddTask={addTask} />
          <TaskListCard tasks={tasks} onToggleTask={toggleTask} onClearCompleted={clearCompleted} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
