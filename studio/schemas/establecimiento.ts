import {defineField, defineType} from 'sanity'

export const establecimiento = defineType({
  name: 'establecimiento',
  title: 'Establecimientos',
  type: 'document',
  fields: [
    defineField({name: 'nombre', title: 'Nombre', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'nombre', maxLength: 96}, validation: (Rule) => Rule.required()}),
    defineField({name: 'localidad', title: 'Localidad', type: 'string'}),
    defineField({name: 'concejo', title: 'Concejo', type: 'string'}),
    defineField({name: 'direccion', title: 'Dirección', type: 'string'}),
    defineField({name: 'telefono', title: 'Teléfono', type: 'string'}),
    defineField({name: 'matanza_2026_desde', title: 'Matanza 2026 · Desde', type: 'date'}),
    defineField({name: 'matanza_2026_hasta', title: 'Matanza 2026 · Hasta', type: 'date'}),
    defineField({name: 'web', title: 'Web oficial', type: 'url'}),
    defineField({name: 'imagen', title: 'Imagen', type: 'image', options: {hotspot: true}}),
    defineField({name: 'notas', title: 'Notas internas', type: 'text', rows: 3}),
  ],
  preview: {select: {title: 'nombre', subtitle: 'localidad', media: 'imagen'}},
})