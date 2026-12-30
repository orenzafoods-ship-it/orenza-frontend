import Image, { getImageProps } from 'next/image'

type Props = { image: string; mobileImage?: string; alt: string; sizes: string; loading?: 'lazy' | 'eager' | 'priority'; showcase?: boolean }
const isPhoto = (url: string) => /\.jpe?g$/i.test(url)

/**
 * The frame for every pack. Cut-outs always show whole. `showcase` adds the dark-to-orange lighting used beside
 * headlines, where a JPG photo fills the panel edge to edge. Phones download only `mobileImage` when there is one.
 */
export function PackFrame({ image, mobileImage, alt, sizes, loading = 'lazy', showcase }: Props) {
  const common = { alt, fill: true, sizes, className: isPhoto(image) ? 'full' : undefined }
  const urgent = loading === 'priority'
  let picture = image && <Image {...common} src={image} alt={alt} {...(urgent ? { preload: true } : { loading })} />
  if (image && mobileImage) {
    const load = { loading: urgent ? 'eager' as const : loading, fetchPriority: urgent ? 'high' as const : undefined }
    const { props } = getImageProps({ ...common, ...load, src: image })
    const { props: phone } = getImageProps({ ...common, src: mobileImage })
    picture = (
      <picture className={isPhoto(mobileImage) ? 'photo-m' : 'cut-m'}>
        <source media="(max-width: 767px)" srcSet={phone.srcSet} sizes={sizes} />
        <img {...props} alt={alt} />
      </picture>
    )
  }
  return <div className={showcase ? 'pack showcase' : 'pack'}>{picture}</div>
}
