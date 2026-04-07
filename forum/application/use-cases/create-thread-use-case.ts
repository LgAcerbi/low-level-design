import Thread from '../../domain/entities/thread'
import ThreadRepository from '../ports/thread-repository.port'
import AuthorResolver from '../ports/author-resolver.port'

class CreateThreadUseCase {
    private threadRepository: ThreadRepository
    private authorResolver: AuthorResolver

    constructor(threadRepository: ThreadRepository, authorResolver: AuthorResolver) {
        this.threadRepository = threadRepository
        this.authorResolver = authorResolver
    }

    public execute(userId: string, title: string, body: string, threadId: string) {
        const author = this.authorResolver.resolve(userId)

        if (!author) {
            throw new Error('User not found')
        }

        const thread = new Thread(threadId, title, body, author, new Date())

        this.threadRepository.save(thread)

        return thread
    }
}

export default CreateThreadUseCase
