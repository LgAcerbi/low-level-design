import ThreadRepository from '../ports/thread-repository.port'
import AuthorResolver from '../ports/author-resolver.port'

class PostCommentUseCase {
    private threadRepository: ThreadRepository
    private authorResolver: AuthorResolver

    constructor(threadRepository: ThreadRepository, authorResolver: AuthorResolver) {
        this.threadRepository = threadRepository
        this.authorResolver = authorResolver
    }

    public execute(userId: string, threadId: string, commentId: string, content: string, parentCommentId?: string) {
        const author = this.authorResolver.resolve(userId)

        if (!author) {
            throw new Error('User not found')
        }

        const thread = this.threadRepository.getById(threadId)

        if (!thread) {
            throw new Error('Thread not found')
        }

        const comment = thread.addComment(commentId, author, content, new Date(), parentCommentId)

        this.threadRepository.save(thread)

        return comment
    }
}

export default PostCommentUseCase
