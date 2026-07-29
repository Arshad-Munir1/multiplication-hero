const LANE_CSS_VARS = ['--lane-color-0', '--lane-color-1', '--lane-color-2', '--lane-color-3'];

export default function Note({ value, laneIndex, travelDurationMs, resolutionKind }) {
  const style = {
    animationDuration: `${travelDurationMs}ms`,
    '--lane-color': `var(${LANE_CSS_VARS[laneIndex % LANE_CSS_VARS.length]})`,
  };

  const className = ['note', resolutionKind ? `judgment-${resolutionKind}` : ''].filter(Boolean).join(' ');

  return (
    <div className={className} style={style}>
      {value}
    </div>
  );
}
