import { getUsers, getUserById, createUser, updateUser, deleteUser } from '../controllers/usersController.js'

export default async function (fastify, opts) {
    fastify.get('/', getUsers)
    fastify.get('/:id', getUserById)
    fastify.post('/', createUser)
    fastify.put('/:id', updateUser)
    fastify.delete('/:id', deleteUser)
}
