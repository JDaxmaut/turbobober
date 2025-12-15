import { CollectionConfig } from 'payload'

export const Test: CollectionConfig = {
  slug: 'test',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'test',
      type: 'text',
      required: true,
    },
  ],
}
