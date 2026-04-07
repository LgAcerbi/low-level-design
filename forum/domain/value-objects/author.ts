class Author {
    public readonly userId: string
    public readonly displayName: string

    constructor(userId: string, displayName: string) {
        if (!displayName || displayName.length < 1) {
            throw new Error('Author display name cannot be empty')
        }

        this.userId = userId
        this.displayName = displayName
    }
}

export default Author
