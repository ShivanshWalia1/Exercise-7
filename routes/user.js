import express from 'express';
const router = express.Router()

import { 
    getAllUser as getAllUser, 
    getUserById as getUserById, 
    createUser as createUser, 
    updateUser as updateUser, 
    deleteUser as deleteUser, 
    searchUser as searchUser 
} from '../databases/database.js'

/* GET /user  
   Returns all users */
router.get('/', function (req, res, next) {
    const user = getAllUser()
    res.status(200).json(user)
})

/* GET /user/:id  
   Returns a single user by ID, or 404 if the user does not exist */
router.get('/:id', (req, res) => {
    let id = Number(req.params.id)
    let result = getUserById(id)

    if (result) {
        res.status(200).json(result)
    } else {
        res.status(404).end()
    }
})

/* POST /user  
   Creates a new user.  
   Requires JSON body with forename and surname. */
router.post('/', (req, res) => {
    if (req.headers["content-type"] !== "application/json") {
        return res.status(415).send("Unsupported Media Type");
    }

    let newItem = req.body

    if (!newItem || typeof newItem.forename !== 'string' || typeof newItem.surname !== 'string') {
        return res.status(422).json({ error: 'Invalid input: forename and surname are required.' })
    }

    const validItem = {
        forename: newItem.forename.trim(),
        surname: newItem.surname.trim()
    };

    try {
        createUser(validItem)
        res.status(201).end()  // Created
    } catch (error) {
        res.status(422)         // Validation failed or cannot create
    }
})

/* PUT /user/:id  
   Updates an existing user.  
   If the user does not exist, it creates a new one with the given ID. */
router.put('/:id', (req, res) => {
    if (req.headers["content-type"] !== "application/json") {
        return res.status(415).send("Unsupported Media Type");
    }

    const id = Number(req.params.id)
    const newItem = req.body

    if (!newItem || typeof newItem.forename !== 'string' || typeof newItem.surname !== 'string') {
        return res.status(422).json({ error: 'Invalid input: forename and surname are required.' })
    }

    const validItem = {
        forename: newItem.forename.trim(),
        surname: newItem.surname.trim()
    }

    try {
        updateUser(id, validItem)
        res.status(200).json(validItem)  // Updated
    } catch (err) {
        createUser({ id, ...validItem }) // Auto-create if not found
        res.status(201).json(validItem)  // Created
    }
})

/* DELETE /user/:id  
   Deletes a user by ID.  
   Returns 404 if the user does not exist. */
router.delete('/:id', (req, res) => {
    const id = Number(req.params.id)
    try {
        deleteUser(id)
        res.status(200).end()     // Successfully deleted
    } catch (err) {
        res.status(404).json({ error: 'Data not found for delete.' })
    }
})

/* POST /user/search  
   Searches users by forename.  
   Requires JSON body with 'forename'. */
router.post('/search', (req, res) => {
    if (req.headers["content-type"] !== "application/json") {
        return res.status(415).send("Unsupported Media Type");
    }

    const { forename } = req.body;
    if (!forename) {
        return res.status(400).json({ error: 'forename is required' });
    }

    const results = searchUser(forename);

    if (results.length > 0) {
        res.status(200).json(results);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

export default router