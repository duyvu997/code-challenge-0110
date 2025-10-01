import { Express } from 'express';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Express TypeScript SQLite CRUD API',
      version: '1.0.0',
      description: 'A simple CRUD API built with Express, TypeScript, and SQLite',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
    ],
    components: {
      schemas: {
        Resource: {
          type: 'object',
          required: ['id', 'name'],
          properties: {
            id: {
              type: 'integer',
              description: 'The auto-generated id of the resource',
            },
            name: {
              type: 'string',
              description: 'The name of the resource',
            },
            description: {
              type: 'string',
              nullable: true,
              description: 'The description of the resource',
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'The creation timestamp',
            },
            updated_at: {
              type: 'string',
              format: 'date-time',
              description: 'The last update timestamp',
            },
          },
        },
        CreateResourceRequest: {
          type: 'object',
          required: ['name'],
          properties: {
            name: {
              type: 'string',
              description: 'The name of the resource',
            },
            description: {
              type: 'string',
              description: 'The description of the resource',
            },
          },
        },
        UpdateResourceRequest: {
          type: 'object',
          properties: {
            name: {
              type: 'string',
              description: 'The name of the resource',
            },
            description: {
              type: 'string',
              nullable: true,
              description: 'The description of the resource',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Error message',
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.ts', './src/app.ts'], // paths to files containing OpenAPI definitions
};

const specs = swaggerJSDoc(options);

export const setupSwagger = (app: Express): void => {
  app.use('/api-docs', swaggerUi.serve);
  app.get('/api-docs', swaggerUi.setup(specs));
};

export default specs;