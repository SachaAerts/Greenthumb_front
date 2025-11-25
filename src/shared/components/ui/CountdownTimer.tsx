interface CountdownTimerProps {
  timeLeft: number;
  formattedTime: string;
  warningThreshold?: number;
}

export const CountdownTimer = ({
  timeLeft,
  formattedTime,
  warningThreshold = 60
}: CountdownTimerProps) => {
  const isWarning = timeLeft < warningThreshold;

  return (
    <div className="text-center">
      <span
        className={`text-lg font-mono transition-colors ${
          isWarning ? 'text-red-600 animate-pulse' : 'text-gt-dark-green'
        }`}
      >
        Code expire dans {formattedTime}
      </span>
    </div>
  );
};