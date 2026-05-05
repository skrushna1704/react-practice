import { Button, Flex ,Text} from '@chakra-ui/react'
import { useEffect, useRef, useState } from 'react'

// Create a timer that counts up
// Start, Stop, Reset buttons
// Display the time in the format HH:MM:SS

const Timer = () => {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef<number | null>(null)

  // Clear interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const start = () => {
    if (isRunning) return
    setIsRunning(true)
    intervalRef.current = window.setInterval(() => {
      setSeconds(prev => prev + 1)
    }, 1000)
  }

  const stop = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setIsRunning(false)
  }

  const reset = () => {
    stop()
    setSeconds(0)
  }

  const formatTime = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600)
    const mins = Math.floor((totalSeconds % 3600) / 60)
    const secs = totalSeconds % 60
    const pad = (n: number) => String(n).padStart(2, '0')
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`
  }

  return (
    <div>
      <Flex alignItems={'center'} gap={'12px'}>
        <Button onClick={start} disabled={isRunning}>Start</Button>
        <Button onClick={stop} disabled={!isRunning}>Stop</Button>
        <Button onClick={reset}>Reset</Button>
        <Text fontSize={'2xl'} fontWeight={'bold'}>{formatTime(seconds)}</Text>
      </Flex>
    </div>
  )
}

export default Timer
