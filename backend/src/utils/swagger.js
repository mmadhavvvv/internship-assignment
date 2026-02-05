const swaggerUi = require('swagger-ui-express');

const swaggerDocument = {
    openapi: '3.0.0',
    info: {
        title: 'Internship Assignment API',
        version: '1.0.0',
        description: 'API Documentation for the Internship Project',
    },
    servers: [
        {
            url: 'http://localhost:5000',
        },
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
            },
        },
    },
    security: [
        {
            bearerAuth: [],
        },
    ],
    paths: {
        '/api/v1/auth/register': {
            post: {
                tags: ['Auth'],
                summary: 'Register a new user',
                requestBody: {
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    name: { type: 'string' },
                                    email: { type: 'string' },
                                    password: { type: 'string' },
                                    role: { type: 'string', enum: ['user', 'admin'] },
                                },
                            },
                        },
                    },
                },
                responses: { 201: { description: 'User created' } },
            },
        },
        '/api/v1/auth/login': {
            post: {
                tags: ['Auth'],
                summary: 'Login user',
                requestBody: {
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    email: { type: 'string' },
                                    password: { type: 'string' },
                                },
                            },
                        },
                    },
                },
                responses: { 200: { description: 'Successful login' } },
            },
        },
        '/api/v1/tasks': {
            get: {
                tags: ['Tasks'],
                summary: 'Get all tasks',
                responses: { 200: { description: 'List of tasks' } },
            },
            post: {
                tags: ['Tasks'],
                summary: 'Create a task',
                requestBody: {
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    title: { type: 'string' },
                                    description: { type: 'string' },
                                    status: { type: 'string', enum: ['pending', 'in-progress', 'completed'] },
                                },
                            },
                        },
                    },
                },
                responses: { 201: { description: 'Task created' } },
            },
        },
    },
};

const swaggerDocs = (app, port) => {
    app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
    console.log(`Swagger Docs available at http://localhost:${port}/api/docs`);
};

module.exports = { swaggerDocs };
