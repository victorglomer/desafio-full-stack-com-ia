import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'

export const listWebHooks: FastifyPluginAsyncZod = async (app) => {
  app.get(
  '/api/webhooks',
  {
    schema: {
      summary: 'List all webhooks',
      tags: ['Webhooks'],
      querystring: z.object({
        limit: z.coerce.number().min(1).max(100).default(20),
      }),
      response: {
        200: z.array(
          z.object({
            id: z.string(),
            method: z.string(),
          }),
        ),
      },
    },
  },
  async (request) => {
    const { limit } = request.query
    void limit

    return [
      { id: 'webhook1', method: 'POST' },
      { id: 'webhook2', method: 'GET' },
    ]
  },
)
}
