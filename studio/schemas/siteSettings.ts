import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Ajustes del sitio',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Nombre del sitio', type: 'string'}),
    defineField({name: 'description', title: 'Descripción', type: 'text', rows: 3}),
    defineField({name: 'seoTitle', title: 'Título SEO de portada', type: 'string'}),
    defineField({name: 'seoDescription', title: 'Meta description de portada', type: 'text', rows: 2}),
    defineField({name: 'socialImage', title: 'Imagen para compartir', type: 'image', options: {hotspot: true}}),
  ],
})