const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
const express = require('express');
const mysql2 = require('mysql2/promise');
const app = express();

app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @swagger
 * /call:
 *   post:
 *     summary: Execute MySQL DB requests via HTTP requests
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               host:
 *                 description: Host MySQL DB for connection
 *                 type: string
 *               port:
 *                 description: Port MySQL DB for connection
 *                 type: integer
 *               user:
 *                 description: User name with MySQL DB permissions
 *                 type: string
 *               password: 
 *                 description: Account password for user
 *                 type: string
 *               database:
 *                 description: Name of the MySQL DB schema to be queried
 *                 type: string
 *               query:
 *                 description: SQL query to execute
 *                 type: string
 *             required:
 *               - host
 *               - port
 *               - user
 *               - password
 *               - database
 *               - query
 *     responses:
 *       200:
 *         description: Result of SQL query execution
 *         content:
 *           application/json:
 *             schema:
 *               oneOf:
 *                 - description: Selection result
 *                   type: array
 *                   items:
 *                     type: object
 *                 - description: Operation result
 *                   type: object
 *       400:
 *         description: Bad Request
 *         content:
 *           application/json:
 *             schema:
 *               properties:
 *                 error:
 *                   description: Message with list of missing fields
 *                   type: string
 *               required:
 *                 - error
 *       500:
 *         description: Server Error
 */
app.post('/call', async (req, res) => {

    const { host, port, user, password, database, query } = req.body;

    if (!host || !port || !user || !password || !database || !query) {
        const requiredFields = ["host", "port", "user", "password", "database", "query"];
        const missingFields = [];

        for (const field of requiredFields) {
            if (!req.body.hasOwnProperty(field) || req.body[field] === undefined || req.body[field] === null || req.body[field] === "") {
            missingFields.push(field);
            }
        }

        return res.status(400).json({ error: 'Missing fields: ' + missingFields });
    }

    const pool = mysql2.createPool({
        host: host,
        port: port,
        user: user,
        password: password,
        database: database,
        connectionLimit: 1
    });

    try {
        const [rows] = await pool.query(query);

        res.set("content-type", "application/json");
        res.status(200).send(JSON.stringify(rows, null, 2));
    } catch (err) {
        res.status(500).send(err.toString());
    } finally {
        await pool.end();
    }
});

app.listen(10386, () => console.log('API started'));
