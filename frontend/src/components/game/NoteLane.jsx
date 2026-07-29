import Note from './Note';

export default function NoteLane({
  laneIndex,
  keyLabel,
  value,
  travelDurationMs,
  resolutionKind,
  roundKey,
  onLaneHit,
}) {
  function handlePointerDown(event) {
    event.preventDefault();
    onLaneHit(laneIndex, performance.now());
  }

  return (
    <div className="lane" onPointerDown={handlePointerDown}>
      <Note
        key={roundKey}
        value={value}
        laneIndex={laneIndex}
        travelDurationMs={travelDurationMs}
        resolutionKind={resolutionKind}
      />
      <div className="lane-key-label">{keyLabel}</div>
    </div>
  );
}
