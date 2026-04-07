import Author from '../../domain/value-objects/author'

interface AuthorResolver {
    resolve(userId: string): Author | null
}

export default AuthorResolver
