'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useTimerStore } from '@/store/useStore'
import { Play, Pause, RotateCcw, Settings } from 'lucide-react'

export function Timer() {
  const { 
    isActive, 
    timeLeft, 
    mode, 
    studyMode,
    startTimer, 
    pauseTimer, 
    resetTimer,
    tick 
  } = useTimerStore()

  const [showCustomModal, setShowCustomModal] = useState(false)
  const [customWork, setCustomWork] = useState(25)
  const [customBreak, setCustomBreak] = useState(5)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isActive) {
      interval = setInterval(() => {
        tick()
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isActive, tick])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const modes = [
    { value: 'pomodoro', label: 'بومودورو', work: 25, break: 5 },
    { value: 'deep', label: 'تركيز عميق', work: 50, break: 10 },
    { value: 'custom', label: 'مخصص', work: customWork, break: customBreak },
  ]

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">
          {mode === 'work' ? 'وقت الدراسة' : 'وقت الراحة'}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Mode Selection */}
        <div className="flex justify-center gap-2">
          {modes.map((m) => (
            <Button
              key={m.value}
              variant={studyMode === m.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => {
                resetTimer()
                startTimer(m.value as 'pomodoro' | 'deep' | 'custom')
              }}
            >
              {m.label}
            </Button>
          ))}
        </div>

        {/* Timer Display */}
        <div className="text-center py-8">
          <div className={`text-7xl font-bold ${
            mode === 'work' ? 'text-primary' : 'text-green-500'
          }`}>
            {formatTime(timeLeft)}
          </div>
          <p className="text-muted-foreground mt-2">
            {mode === 'work' ? 'ركز على دراستك' : 'خذ استراحة'}
          </p>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4">
          <Button
            size="lg"
            onClick={isActive ? pauseTimer : () => startTimer(studyMode)}
            className="w-32"
          >
            {isActive ? (
              <>
                <Pause className="ml-2 h-5 w-5" />
                إيقاف
              </>
            ) : (
              <>
                <Play className="ml-2 h-5 w-5" />
                بدء
              </>
            )}
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            onClick={resetTimer}
          >
            <RotateCcw className="h-5 w-5" />
          </Button>
        </div>

        {/* Progress indicator */}
        <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
          <div
            className={`h-2 rounded-full transition-all ${
              mode === 'work' ? 'bg-primary' : 'bg-green-500'
            }`}
            style={{
              width: `${(timeLeft / ((studyMode === 'deep' ? (mode === 'work' ? 50 : 10) : studyMode === 'custom' ? (mode === 'work' ? customWork : customBreak) : mode === 'work' ? 25 : 5)) * 60) * 100}%`
            }}
          />
        </div>
      </CardContent>
    </Card>
  )
}
