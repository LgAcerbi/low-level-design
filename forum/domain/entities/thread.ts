import Author from '../value-objects/author'
import Comment from './comment'

type ThreadStatus = 'open' | 'locked' | 'deleted'

class Thread {
    public readonly id: string
    public readonly title: string
    public readonly body: string
    public readonly author: Author
    public readonly createdAt: Date
    public status: ThreadStatus
    private comments: Comment[]

    private static EDIT_WINDOW_MINUTES = 15

    constructor(id: string, title: string, body: string, author: Author, createdAt: Date) {
        if (!title || title.length < 3) {
            throw new Error('Thread title must be at least 3 characters')
        }

        if (title.length > 120) {
            throw new Error('Thread title cannot exceed 120 characters')
        }

        if (!body || body.length === 0) {
            throw new Error('Thread body cannot be empty')
        }

        if (body.length > 5000) {
            throw new Error('Thread body cannot exceed 5000 characters')
        }

        this.id = id
        this.title = title
        this.body = body
        this.author = author
        this.createdAt = createdAt
        this.status = 'open'
        this.comments = []
    }

    public addComment(commentId: string, author: Author, content: string, now: Date, parentCommentId?: string) {
        if (this.status === 'locked') {
            throw new Error('Cannot comment on a locked thread')
        }

        if (this.status === 'deleted') {
            throw new Error('Cannot comment on a deleted thread')
        }

        if (parentCommentId) {
            const parentExists = this.comments.some(c => c.id === parentCommentId && !c.deleted)
            if (!parentExists) {
                throw new Error('Parent comment not found or was deleted')
            }
        }

        const comment = new Comment(commentId, author, content, parentCommentId ?? null, now)
        this.comments.push(comment)

        return comment
    }

    public editComment(commentId: string, requestingUserId: string, newContent: string, now: Date) {
        const comment = this.findComment(commentId)

        if (comment.author.userId !== requestingUserId) {
            throw new Error('Only the author can edit their comment')
        }

        comment.edit(newContent, now, Thread.EDIT_WINDOW_MINUTES)
    }

    public deleteComment(commentId: string, requestingUserId: string, isModerator: boolean) {
        const comment = this.findComment(commentId)

        if (comment.author.userId !== requestingUserId && !isModerator) {
            throw new Error('Only the author or a moderator can delete a comment')
        }

        comment.softDelete()
    }

    public lock() {
        if (this.status === 'deleted') {
            throw new Error('Cannot lock a deleted thread')
        }

        this.status = 'locked'
    }

    public unlock() {
        if (this.status !== 'locked') {
            throw new Error('Thread is not locked')
        }

        this.status = 'open'
    }

    public softDelete() {
        this.status = 'deleted'
    }

    public getComments(): ReadonlyArray<Comment> {
        return this.comments
    }

    private findComment(commentId: string): Comment {
        const comment = this.comments.find(c => c.id === commentId)

        if (!comment) {
            throw new Error('Comment not found')
        }

        return comment
    }
}

export default Thread
export type { ThreadStatus }
