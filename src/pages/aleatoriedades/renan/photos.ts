const modules = import.meta.glob<string>('../../../assets/renan/*.{png,jpg,jpeg,webp,gif,avif}', {
  eager: true,
  import: 'default',
})

export const renanPhotos = Object.values(modules)
