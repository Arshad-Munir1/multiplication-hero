const LABELS = {
  perfect: 'PERFECT!',
  good: 'GOOD',
  miss: 'MISS',
};

export default function FeedbackPopup({ judgment, popKey }) {
  if (!judgment) return null;
  return (
    <div className={`feedback-popup ${judgment}`} key={popKey}>
      {LABELS[judgment]}
    </div>
  );
}
