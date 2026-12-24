export default function Head({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="head reveal">
      <h2 className="title">{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  )
}
