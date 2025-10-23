import bcrypt from 'bcrypt'
import * as userService from '../services/usersService.js'

/**
 * Lấy danh sách tất cả users
 */
export async function getUsers(req, reply) {
    try {
        const users = await userService.getAll(req.server.db)
        reply.send(users)
    } catch (err) {
        console.error(err)
        reply.code(500).send({ message: 'Internal server error' })
    }
}

/**
 * Lấy user theo ID
 */
export async function getUserById(req, reply) {
    try {
        const user = await userService.getById(req.server.db, req.params.id)
        if (!user) {
            return reply.code(404).send({ message: 'User not found' })
        }
        reply.send(user)
    } catch (err) {
        console.error(err)
        reply.code(500).send({ message: 'Internal server error' })
    }
}

/**
 * Tạo user mới (có hash password)
 */
export async function createUser(req, reply) {
    try {
        const { name, email, password } = req.body

        // Kiểm tra dữ liệu đầu vào
        if (!name || !email || !password) {
            return reply.code(400).send({ message: 'Name, email và password là bắt buộc' })
        }

        // Hash mật khẩu (giống Laravel Hash::make)
        const hashedPassword = await bcrypt.hash(password, 10)

        const id = await userService.create(req.server.db, {
            name,
            email,
            password: hashedPassword,
        })

        reply.code(201).send({ id, message: 'User created successfully' })
    } catch (err) {
        console.error(err)
        // Nếu MySQL báo trùng email chẳng hạn
        if (err.code === 'ER_DUP_ENTRY') {
            return reply.code(400).send({ message: 'Email already exists' })
        }
        reply.code(500).send({ message: 'Internal server error' })
    }
}

/**
 * Cập nhật user
 */
export async function updateUser(req, reply) {
    try {
        const { id } = req.params
        const { name, email, password } = req.body

        const dataToUpdate = {}
        if (name) dataToUpdate.name = name
        if (email) dataToUpdate.email = email
        if (password) {
            dataToUpdate.password = await bcrypt.hash(password, 10)
        }

        const result = await userService.update(req.server.db, id, dataToUpdate)
        reply.send({ message: 'User updated successfully', result })
    } catch (err) {
        console.error(err)
        reply.code(500).send({ message: 'Internal server error' })
    }
}

/**
 * Xóa user
 */
export async function deleteUser(req, reply) {
    try {
        const result = await userService.remove(req.server.db, req.params.id)
        reply.send({ message: 'User deleted successfully', result })
    } catch (err) {
        console.error(err)
        reply.code(500).send({ message: 'Internal server error' })
    }
}
