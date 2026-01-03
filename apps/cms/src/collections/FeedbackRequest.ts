import { CollectionConfig } from 'payload'

export const FeedbackRequest: CollectionConfig = {
  slug: 'feedback-request',
  access: {
    create: () => true,
    read: () => true,
  },
  fields: [
    {
      name: 'Name',
      type: 'text',
      required: true,
    },
    {
      name: 'Email',
      type: 'email',
      required: true,
    },
    {
      name: 'Telephone',
      type: 'text',
      //@ts-expect-error unexpected any
      validate: (value) => {
        const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im

        if (typeof value !== 'string') return 'Invalid phone number'
        const validationResult = phoneRegex.test(value)
        if (!validationResult) return 'Invalid phone number'
        return true
      },
      required: true,
    },
    {
      name: 'Message',
      type: 'textarea',
      required: true,
    },
  ],
}
