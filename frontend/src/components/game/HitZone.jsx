export default function HitZone({ flash }) {
  return <div className={`hit-zone${flash ? ' flash' : ''}`} />;
}
