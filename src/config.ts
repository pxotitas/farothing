export const REPO = { owner: 'pxotitas', name: 'farothing' } as const

export const BRANCHES = { blog: 'blog', wallpapers: 'wallpapers' } as const

export const SEEDS = { light: '#f5b042', dark: '#4287f5' } as const

export const VIDEOS = {
  secret: '3L5D8by1AtI',
  aleatorio: '6_hl8AB7Uf0',
} as const

export const LINKS = {
  portfolio: 'https://anthophicous.github.io/',
  github: 'https://github.com/AnThophicous',
  email: 'contato.brennoleon@gmail.com',
} as const

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
