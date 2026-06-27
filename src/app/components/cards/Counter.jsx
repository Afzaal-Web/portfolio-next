import { useCounterAnimation } from '../../hooks/useCounterAnimation';

function Counter({ value, suffix = '', textValue, label }) {
  const { count, ref } = useCounterAnimation(value);

  const displayValue = textValue || `${count}${suffix}`;

  return (
    <div className="stat-counter glass-card" ref={ref}>
      <div className="stat-value">{displayValue}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default Counter;
