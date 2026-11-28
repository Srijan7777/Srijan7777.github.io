/** Renders `**phrase**` segments in gold; everything else as plain text. */
export function Highlight({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-gold">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  )
}
