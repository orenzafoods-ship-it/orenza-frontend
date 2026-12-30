import Image from 'next/image'

type Props = { image: string; alt: string; sizes: string; loading?: 'lazy' | 'eager' | 'priority'; showcase?: boolean }

/**
 * The frame for every pack. Cut-outs always show whole. `showcase` adds the dark-to-orange lighting used beside
 * headlines, where a JPG photo fills the panel edge to edge.
 */
export function PackFrame({ image, alt, sizes, loading = 'lazy', showcase }: Props) {
  return (
    <div className={showcase ? 'pack showcase' : 'pack'}>
      {image && (
        <Image src={image} alt={alt} fill sizes={sizes} className={/\.jpe?g$/i.test(image) ? 'full' : undefined}
          {...(loading === 'priority' ? { preload: true } : { loading })} />
      )}
    </div>
  )
}
