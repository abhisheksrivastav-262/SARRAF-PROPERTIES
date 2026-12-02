const DIGIT_RUN_PATTERN = /(\d+(?:[.,]\d+)*)/g;

/** Wrap numeric runs so serif display headings render uniform full-height lining digits. */
export function LiningText({ text }: { text: string }) {
  if (!text || !/\d/.test(text)) return <>{text}</>;
  const parts = text.split(DIGIT_RUN_PATTERN);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <span className="lining-num" key={index}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

