import { Command } from 'commander'
import knex from 'knex'
import config from '../../../knexfile.js'
import chalk from 'chalk'

const migrate = new Command('migrate')
    .description('Chạy toàn bộ migration')
    .action(async () => {
        const db = knex(config.development)
        try {
            const [batch, log] = await db.migrate.latest()
            if (log.length === 0) {
                console.log(chalk.yellow('⚠️  Không có migration nào để chạy.'))
            } else {
                console.log(chalk.green(`✅ Batch ${batch} run:`))
                log.forEach((file) => console.log('  -', file))
            }
        } catch (err) {
            console.error(chalk.red('❌ Lỗi chạy migration:'), err.message)
        } finally {
            await db.destroy()
        }
    })

export default migrate
