import layoutLabImage from '../assets/projects/layout-lab.png'
import swatchproofImage from '../assets/projects/swatchproof.png'

export type Project = {
  title: string
  description: string
  tags: string[]
  link?: string
  repo?: string
  // A 16:10 screenshot shown at the top of the card.
  image?: { src: string; alt: string }
}

// Add a project by adding an entry here.
export const projects: Project[] = [
  {
    title: 'Swatchproof',
    description:
      'Turns one brand color into an accessible palette, with WCAG contrast checks and color blindness simulation. Uses custom OKLCH color math and runs entirely in the browser.',
    tags: ['React', 'TypeScript', 'Accessibility'],
    link: 'https://kyungkwon01.github.io/swatchproof/',
    repo: 'https://github.com/kyungkwon01/swatchproof',
    image: {
      src: swatchproofImage,
      alt: 'Swatchproof showing a rose color palette and light and dark interface previews',
    },
  },
  {
    title: 'Layout Lab',
    description:
      'A flexbox playground: start from a real layout pattern, tune the container or any single box, watch the layout respond, and copy the matching CSS. Fully keyboard and screen reader friendly.',
    tags: ['React', 'TypeScript', 'CSS'],
    link: 'https://kyungkwon01.github.io/layout-lab/',
    repo: 'https://github.com/kyungkwon01/layout-lab',
    image: {
      src: layoutLabImage,
      alt: 'Layout Lab with layout presets across the top, flexbox controls on the left, and six cards wrapping onto two rows beside labelled axis arrows',
    },
  },
]
