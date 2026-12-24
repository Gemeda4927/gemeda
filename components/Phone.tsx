import Image from 'next/image'

type Props = { src: string; alt: string; className?: string; priority?: boolean }

export default function Phone({ src, alt, className = '', priority }: Props) {
  return (
    <div className={`overflow-hidden rounded-[1.9rem] border-[6px] border-slate-900 bg-slate-900 ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={720}
        height={1280}
        sizes="(max-width: 640px) 45vw, 260px"
        priority={priority}
        className="h-auto w-full rounded-[1.45rem]"
      />
    </div>
  )
}
