import { sampleSite } from '@/lib/site-mode'
import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'

/** 목록에서는 작은 파일을, 큰 자리에서는 본 파일을 브라우저가 고른다. */
export function Photo({
  image,
  alt,
  sizes,
  className,
  eager,
}: {
  image: ImageAsset
  /** 꾸밈 사진이면 빈 글자 */
  alt: string
  sizes: string
  className?: string
  eager?: boolean
}) {
  const thumbWidth = Math.round((640 * image.width) / Math.max(image.width, image.height))
  return (
    <img
      src={image.url}
      srcSet={image.thumb ? `${image.thumb} ${thumbWidth}w, ${image.url} ${image.width}w` : undefined}
      sizes={image.thumb ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      className={cn('block bg-secondary object-cover', className)}
    />
  )
}

export function DoctorPhoto({ image, ...props }: Omit<Parameters<typeof Photo>[0], 'image'> & { image: ImageAsset | null }) {
  if (image) return <Photo image={image} {...props} />
  if (!sampleSite) return null
  return (
    <span
      aria-hidden="true"
      className={cn(
        'block border border-foreground/15 bg-foreground/3 bg-[linear-gradient(to_top_right,transparent_calc(50%-0.5px),var(--border)_50%,transparent_calc(50%+0.5px))]',
        props.className,
      )}
    />
  )
}
