import { FeedbackRequest as TypeFeedbackRequest } from '@/payload-types'
import { CollectionAfterChangeHook, CollectionConfig } from 'payload'

const afterChangeHook: CollectionAfterChangeHook<TypeFeedbackRequest> = async ({
  doc,
  operation,
}) => {
  if (operation !== 'create') return

  const surveyId = process.env.SURVEY_ID
  if (!surveyId) {
    console.error('SURVEY_ID is not set')
    return
  }

  try {
    const body = {
      name: doc.Name,
      email: doc.Email,
      telephone: doc.Telephone,
      message: doc.Message,
    }

    const res = await fetch(`https://api.forms.yandex.net/v1/surveys/${surveyId}/form`, {
      method: 'POST',
      body: JSON.stringify(body),
    })

    const json = await res.json()
    if (!res.ok) {
      console.error('Error submitting feedback')
      console.error(json)
    }
    console.log('Feedback submitted successfully')
    console.log(json)
  } catch (error) {
    console.error('Error submitting feedback')
    console.error(error)
  }
}

export const FeedbackRequest: CollectionConfig = {
  slug: 'feedback-request',
  access: {
    create: () => true,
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
  hooks: {
    afterChange: [afterChangeHook],
  },
}
