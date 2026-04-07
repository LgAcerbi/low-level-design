import Author from '../value-objects/author'

class Comment {
    public readonly id: string
    public readonly author: Author
    public readonly parentCommentId: string | null
    public readonly createdAt: Date
    public content: string
    public editedAt: Date | null
    public deleted: boolean

    constructor(id: string, author: Author, content: string, parentCommentId: string | null, createdAt: Date) {
        if (!content || content.length === 0) {
            throw new Error('Comment content cannot be empty')
        }

        if (content.length > 1500) {
            throw new Error('Comment content cannot exceed 1500 characters')
        }

        this.id = id
        this.author = author
        this.content = content
        this.parentCommentId = parentCommentId
        this.createdAt = createdAt
        this.editedAt = null
        this.deleted = false
    }

    public edit(newContent: string, now: Date, editWindowMinutes: number) {
        if (this.deleted) {
            throw new Error('Cannot edit a deleted comment')
        }

        const elapsed = now.getTime() - this.createdAt.getTime()
        const windowMs = editWindowMinutes * 60 * 1000

        if (elapsed > windowMs) {
            throw new Error('Edit window has expired')
        }

        if (!newContent || newContent.length === 0) {
            throw new Error('Comment content cannot be empty')
        }

        if (newContent.length > 1500) {
            throw new Error('Comment content cannot exceed 1500 characters')
        }

        this.content = newContent
        this.editedAt = now
    }

    public softDelete() {
        this.deleted = true
        this.content = '[deleted]'
    }
}

export default Comment
