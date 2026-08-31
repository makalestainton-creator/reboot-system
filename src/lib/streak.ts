import { differenceInDays, differenceInSeconds, isSameDay, startOfDay } from 'date-fns'

export interface StreakMetrics {
  currentDays: number
  currentHours: number
  currentMinutes: number
  currentSeconds: number
  totalSeconds: number
  progressPercent: number
  isGoalReached: boolean
  daysUntilGoal: number
  nextMilestone: { name: string; days: number; progress: number } | null
}

export class StreakEngine {
  static calculateMetrics(startDate: Date, goalDays: number): StreakMetrics {
    const now = new Date()
    const totalSeconds = Math.max(0, Math.floor(differenceInSeconds(now, startDate)))
    
    const startDay = startOfDay(startDate)
    const nowDay = startOfDay(now)
    const currentDays = Math.max(0, differenceInDays(nowDay, startDay))
    
    const remainingSeconds = totalSeconds % 86400
    const currentHours = Math.floor(remainingSeconds / 3600)
    const currentMinutes = Math.floor((remainingSeconds % 3600) / 60)
    const currentSeconds = remainingSeconds % 60
    
    const progressPercent = Math.min(100, (currentDays / goalDays) * 100)
    const isGoalReached = currentDays >= goalDays
    const daysUntilGoal = Math.max(0, goalDays - currentDays)
    
    const milestones = [7, 14, 21, 30, 45, 60, 90, 180, 365]
    const nextMilestoneDays = milestones.find(d => d > currentDays)
    const nextMilestone = nextMilestoneDays ? {
      name: this.getMilestoneName(nextMilestoneDays),
      days: nextMilestoneDays,
      progress: (currentDays / nextMilestoneDays) * 100
    } : null
    
    return {
      currentDays,
      currentHours,
      currentMinutes,
      currentSeconds,
      totalSeconds,
      progressPercent,
      isGoalReached,
      daysUntilGoal,
      nextMilestone
    }
  }

  static hasCheckedInToday(lastCheckin: Date | null): boolean {
    if (!lastCheckin) return false
    return isSameDay(new Date(lastCheckin), new Date())
  }

  private static getMilestoneName(days: number): string {
    const names: Record<number, string> = {
      7: 'One Week Warrior',
      14: 'Dopamine Reset',
      21: '21 Day Habit',
      30: 'Month of Freedom',
      45: 'Flatline Navigator',
      60: 'Rewiring Phase',
      90: 'Quarter Master',
      180: 'Half Year Hero',
      365: 'Full Reboot'
    }
    return names[days] || `${days} Day Milestone`
  }
}