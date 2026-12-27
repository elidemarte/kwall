/** Names the chapter she wrote for a volume she co-edited. */
export function ChapterNote({ title }: { title: string }) {
  return (
    <>
      Kwall also contributed a chapter titled: “<em>{title}.</em>”
    </>
  );
}
