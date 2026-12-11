import styles from "./fractionsLesson.module.css";

type FractionShape = "bar" | "circle" | "number-line";

type FractionVisualProps = {
  numerator: number;
  denominator: number;
  description: string;
  shape?: FractionShape;
  className?: string;
};

function getSlicePath(index: number, denominator: number) {
  const center = 70;
  const radius = 55;
  const startAngle = (-90 + (index * 360) / denominator) * (Math.PI / 180);
  const endAngle = (-90 + ((index + 1) * 360) / denominator) * (Math.PI / 180);
  const startX = center + radius * Math.cos(startAngle);
  const startY = center + radius * Math.sin(startAngle);
  const endX = center + radius * Math.cos(endAngle);
  const endY = center + radius * Math.sin(endAngle);
  const largeArc = 360 / denominator > 180 ? 1 : 0;

  return `M ${center} ${center} L ${startX} ${startY} A ${radius} ${radius} 0 ${largeArc} 1 ${endX} ${endY} Z`;
}

function FractionBar({ numerator, denominator }: Pick<FractionVisualProps, "numerator" | "denominator">) {
  const rows = Math.max(1, Math.ceil(numerator / denominator));

  return (
    <div className={styles.barSet} aria-hidden="true">
      {Array.from({ length: rows }, (_, row) => (
        <div className={styles.fractionBar} key={row}>
          {Array.from({ length: denominator }, (_, part) => (
            <span
              className={
                row * denominator + part < numerator
                  ? styles.partFilled
                  : styles.partEmpty
              }
              key={part}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function FractionCircle({ numerator, denominator }: Pick<FractionVisualProps, "numerator" | "denominator">) {
  return (
    <svg className={styles.circleVisual} viewBox="0 0 140 140" aria-hidden="true">
      {denominator === 1 ? (
        <circle cx="70" cy="70" r="55" className={numerator > 0 ? styles.circleFilled : styles.circleEmpty} />
      ) : (
        Array.from({ length: denominator }, (_, index) => (
          <path
            className={index < numerator ? styles.circleFilled : styles.circleEmpty}
            d={getSlicePath(index, denominator)}
            key={index}
          />
        ))
      )}
      <circle cx="70" cy="70" r="55" className={styles.circleOutline} />
    </svg>
  );
}

function FractionNumberLine({ numerator, denominator }: Pick<FractionVisualProps, "numerator" | "denominator">) {
  const start = 24;
  const end = 256;
  const point = start + (end - start) * Math.min(numerator / denominator, 1);

  return (
    <svg className={styles.numberLineVisual} viewBox="0 0 280 88" aria-hidden="true">
      <path d={`M${start} 38H${end}`} className={styles.numberLineBase} />
      <path d={`M${start} 38H${point}`} className={styles.numberLineFilled} />
      {Array.from({ length: denominator + 1 }, (_, index) => {
        const x = start + ((end - start) * index) / denominator;
        return <path d={`M${x} 30v16`} className={styles.numberLineTick} key={index} />;
      })}
      <circle cx={point} cy="38" r="7" className={styles.numberLinePoint} />
      <text x={point} y="19" textAnchor="middle" className={styles.numberLineFractionLabel}>
        {numerator}/{denominator}
      </text>
      <text x={start} y="72" textAnchor="middle" className={styles.numberLineLabel}>0</text>
      <text x={end} y="72" textAnchor="middle" className={styles.numberLineLabel}>1</text>
    </svg>
  );
}

export function FractionVisual({
  numerator,
  denominator,
  description,
  shape = "bar",
  className = "",
}: FractionVisualProps) {
  const visualShape = numerator > denominator && shape !== "bar" ? "bar" : shape;

  return (
    <div
      className={`${styles.fractionVisual} ${className}`}
      role="img"
      aria-label={description}
    >
      {visualShape === "circle" && <FractionCircle numerator={numerator} denominator={denominator} />}
      {visualShape === "number-line" && <FractionNumberLine numerator={numerator} denominator={denominator} />}
      {visualShape === "bar" && <FractionBar numerator={numerator} denominator={denominator} />}
    </div>
  );
}
