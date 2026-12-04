import { Head } from 'vite-react-ssg'

const SITE = 'https://solucoes.sublime-se.com'
const DEFAULT_IMAGE = `${SITE}/og-image.jpg`
const DEFAULT_IMAGE_ALT = 'Sublime-se Soluções: sites, landing pages e automações para pequenos negócios'

// Título, descrição, canonical e imagem de compartilhamento por página. Fica no HTML
// estático gerado pelo SSG, por isso o Google vê cada página como única.
// noindex: use em páginas que não devem aparecer no Google (ex.: apresentação).
export default function Seo({ title, description, path, image = DEFAULT_IMAGE, imageAlt = DEFAULT_IMAGE_ALT, noindex = false }) {
  const url = `${SITE}${path}`
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
    </Head>
  )
}
