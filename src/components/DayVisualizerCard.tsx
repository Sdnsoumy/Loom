import { Text, View } from 'react-native';

interface DayVisualizerCardProps {
  completedCount: number;
  totalCount: number;
}

export function DayVisualizerCard({ completedCount, totalCount }: DayVisualizerCardProps) {
  const ratio = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <View className="min-h-[140px] flex-1 rounded-3xl bg-rose-100/80 p-4 dark:bg-rose-900/60">
      <Text className="text-sm font-semibold text-rose-900 dark:text-rose-100">Day pulse</Text>
      <Text className="mt-2 text-4xl font-bold text-rose-950 dark:text-rose-50">{ratio}%</Text>
      <Text className="mt-1 text-xs text-rose-700 dark:text-rose-200">
        {completedCount} of {totalCount} tasks complete
      </Text>
      <View className="mt-4 h-2 overflow-hidden rounded-full bg-rose-200 dark:bg-rose-950">
        <View className="h-full rounded-full bg-rose-500" style={{ width: `${ratio}%` }} />
      </View>
    </View>
  );
}
