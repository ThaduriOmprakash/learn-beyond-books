import type { TopicIllustrationKind } from "@/features/mathematics/topics";
import styles from "./TopicIllustration.module.css";

const toneClasses: Record<TopicIllustrationKind, string> = {
  "number-line": styles.sage,
  arithmetic: styles.yellow,
  fraction: styles.blue,
  decimal: styles.orange,
  factors: styles.sage,
  geometry: styles.blue,
  measurement: styles.yellow,
  ratio: styles.orange,
  percentage: styles.sage,
  function: styles.blue,
  probability: styles.yellow,
  complex: styles.orange,
  calculus: styles.sage,
};

export function TopicIllustration({
  kind,
  caption,
  size = "card",
}: {
  kind: TopicIllustrationKind;
  caption: string;
  size?: "card" | "feature";
}) {
  return (
    <div className={`${styles.art} ${toneClasses[kind]} ${size === "feature" ? styles.feature : ""}`}>
      <span className={styles.artLabel}>A VISUAL NOTE</span>
      <svg className={styles.diagram} viewBox="0 0 240 150" aria-hidden="true">
        {kind === "number-line" && (
          <>
            <path d="M28 82H212" className={styles.line} />
            {[0, 1, 2, 3, 4, 5].map((value) => (
              <g key={value}>
                <path d={`M${38 + value * 34} 72v20`} className={styles.line} />
                <text x={38 + value * 34} y="112" textAnchor="middle" className={styles.text}>
                  {value}
                </text>
              </g>
            ))}
            <circle cx="140" cy="82" r="8" className={styles.accentFill} />
          </>
        )}
        {kind === "arithmetic" && (
          <>
            <rect x="45" y="34" width="150" height="82" rx="14" className={styles.paperShape} />
            <text x="120" y="69" textAnchor="middle" className={styles.textLarge}>27 + 18</text>
            <path d="M76 83h88" className={styles.dashed} />
            <text x="120" y="105" textAnchor="middle" className={styles.textAccent}>37 + 8 = 45</text>
          </>
        )}
        {kind === "fraction" && (
          <>
            {[0, 1, 2, 3].map((part) => (
              <rect
                key={part}
                x={48 + part * 37}
                y="46"
                width="34"
                height="58"
                rx="6"
                className={part < 3 ? styles.accentFill : styles.paperShape}
              />
            ))}
            <text x="120" y="130" textAnchor="middle" className={styles.text}>3 of 4 equal parts</text>
          </>
        )}
        {kind === "decimal" && (
          <>
            <rect x="40" y="41" width="66" height="66" rx="12" className={styles.paperShape} />
            <rect x="134" y="41" width="66" height="66" rx="12" className={styles.accentFill} />
            <text x="73" y="82" textAnchor="middle" className={styles.textLarge}>3</text>
            <text x="120" y="82" textAnchor="middle" className={styles.textLarge}>.</text>
            <text x="167" y="82" textAnchor="middle" className={styles.textLarge}>4</text>
            <text x="73" y="126" textAnchor="middle" className={styles.text}>ones</text>
            <text x="167" y="126" textAnchor="middle" className={styles.text}>tenths</text>
          </>
        )}
        {kind === "factors" && (
          <>
            <text x="120" y="34" textAnchor="middle" className={styles.textAccent}>12</text>
            <path d="M120 43 65 75M120 43l55 32M120 43v45" className={styles.line} />
            <rect x="34" y="75" width="62" height="40" rx="10" className={styles.paperShape} />
            <rect x="89" y="88" width="62" height="40" rx="10" className={styles.accentShape} />
            <rect x="144" y="75" width="62" height="40" rx="10" className={styles.paperShape} />
            <text x="65" y="101" textAnchor="middle" className={styles.text}>1 × 12</text>
            <text x="120" y="114" textAnchor="middle" className={styles.text}>2 × 6</text>
            <text x="175" y="101" textAnchor="middle" className={styles.text}>3 × 4</text>
          </>
        )}
        {kind === "geometry" && (
          <>
            <path d="M52 111 92 43l41 68Z" className={styles.accentShape} />
            <circle cx="169" cy="76" r="33" className={styles.paperShape} />
            <rect x="80" y="67" width="49" height="43" rx="2" className={styles.lineShape} />
            <path d="M103 67v43M80 88h49" className={styles.dashed} />
          </>
        )}
        {kind === "measurement" && (
          <>
            <rect x="26" y="56" width="188" height="48" rx="10" className={styles.accentFill} />
            {Array.from({ length: 13 }, (_, index) => {
              const x = 42 + index * 14;
              const height = index % 4 === 0 ? 23 : index % 2 === 0 ? 17 : 10;
              return <path key={index} d={`M${x} 60v${height}`} className={styles.line} />;
            })}
            <text x="42" y="130" className={styles.text}>0</text>
            <text x="196" y="130" className={styles.text}>12 cm</text>
          </>
        )}
        {kind === "ratio" && (
          <>
            {[0, 1].map((dot) => (
              <circle key={`a${dot}`} cx={78 + dot * 34} cy="65" r="13" className={styles.accentFill} />
            ))}
            {[0, 1, 2].map((dot) => (
              <circle key={`b${dot}`} cx={61 + dot * 34} cy="103" r="13" className={styles.paperShape} />
            ))}
            <text x="180" y="68" className={styles.textAccent}>2</text>
            <text x="180" y="107" className={styles.textAccent}>3</text>
          </>
        )}
        {kind === "percentage" && (
          <>
            {Array.from({ length: 25 }, (_, index) => (
              <rect
                key={index}
                x={55 + (index % 5) * 28}
                y={31 + Math.floor(index / 5) * 22}
                width="23"
                height="17"
                rx="3"
                className={index < 5 ? styles.accentFill : styles.paperShape}
              />
            ))}
            <text x="120" y="145" textAnchor="middle" className={styles.text}>5 of 25 squares = 20%</text>
          </>
        )}
        {kind === "function" && (
          <>
            <rect x="30" y="50" width="52" height="48" rx="12" className={styles.paperShape} />
            <rect x="94" y="50" width="52" height="48" rx="12" className={styles.accentFill} />
            <rect x="158" y="50" width="52" height="48" rx="12" className={styles.paperShape} />
            <path d="M82 74h12M146 74h12" className={styles.line} />
            <path d="m89 69 5 5-5 5M153 69l5 5-5 5" className={styles.line} />
            <text x="56" y="80" textAnchor="middle" className={styles.text}>x</text>
            <text x="120" y="80" textAnchor="middle" className={styles.text}>rule</text>
            <text x="184" y="80" textAnchor="middle" className={styles.text}>y</text>
            <text x="120" y="125" textAnchor="middle" className={styles.textAccent}>input → output</text>
          </>
        )}
        {kind === "probability" && (
          <>
            <path d="M120 36 190 76l-70 40-70-40Z" className={styles.paperShape} />
            <path d="M120 36v80M50 76h140M85 56l70 40M155 56 85 96" className={styles.dashed} />
            <circle cx="120" cy="76" r="7" className={styles.accentFill} />
            <text x="120" y="138" textAnchor="middle" className={styles.text}>condition → smaller sample</text>
          </>
        )}
        {kind === "complex" && (
          <>
            <path d="M48 110H204M92 126V30" className={styles.line} />
            <path d="m200 106 5 4-5 4M88 34l4-5 4 5" className={styles.line} />
            <circle cx="150" cy="62" r="8" className={styles.accentFill} />
            <path d="M150 62h-58M150 62v48" className={styles.dashed} />
            <text x="151" y="48" textAnchor="middle" className={styles.textAccent}>3 + 2i</text>
            <text x="74" y="124" className={styles.text}>real</text>
            <text x="52" y="45" className={styles.text}>imaginary</text>
          </>
        )}
        {kind === "calculus" && (
          <>
            <path d="M34 116H210M56 128V28" className={styles.line} />
            <path d="M62 112c35-2 42-19 55-42s30-30 70-32" className={styles.curve} />
            <path d="M106 86 177 34" className={styles.tangent} />
            <circle cx="127" cy="70" r="6" className={styles.accentFill} />
            <text x="179" y="29" className={styles.textAccent}>tangent</text>
          </>
        )}
      </svg>
      <span className={styles.caption}>{caption}</span>
    </div>
  );
}
