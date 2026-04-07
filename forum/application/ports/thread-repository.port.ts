import Thread from '../../domain/entities/thread'

interface ThreadRepository {
    getById(id: string): Thread | null
    save(thread: Thread): void
}

export default ThreadRepository
