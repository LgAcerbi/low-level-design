import ThreadRepository from '../ports/thread-repository.port'

class LockThreadUseCase {
    private threadRepository: ThreadRepository

    constructor(threadRepository: ThreadRepository) {
        this.threadRepository = threadRepository
    }

    public execute(threadId: string) {
        const thread = this.threadRepository.getById(threadId)

        if (!thread) {
            throw new Error('Thread not found')
        }

        thread.lock()

        this.threadRepository.save(thread)
    }
}

export default LockThreadUseCase
