export interface LinkWord {
  word: string
  url: string
}

export interface ContentBlock {
  text: string
  bold?: boolean
  center?: boolean
  boldWords?: string[]
  links?: LinkWord[]
}

export interface Section {
  image: string
  imageAfterBlock?: number
  title?: string
  title2?: string
  blocks: ContentBlock[]
}

export interface CategoryWithColor {
  name: string
  className: string
}

export interface Blog {
  id: number
  title: string
  author: string
  day: string
  date: string
  coverImage: string
  shortDescription: string
  categories: CategoryWithColor[]
  sections: Section[]
}

export interface BlogState {
  blogs: Blog[]
  selectedBlogId: number | null
}

export interface BlogCardProps {
  id: number
  coverImage: string
  title: string
  author?: string
  date: string
  day?: string
  shortDescription: string
  categories: CategoryWithColor[]
  theme: "light" | "dark"
  horizontal?: boolean
  size?: "small" | "large"
}

export interface BlogDetailProps {
  blogId: number
}

export interface Link {
  word: string
  url: string
}

export interface HeroProps {
    title: string
}

export interface NavLinkProps {
  to: string
  label: string
  onClick?: () => void
}

export interface NewsletterProps {
  badge?: string
  title?: string
  description?: string
  placeholder?: string
  buttonText?: string
  privacyText?: string
  privacyLinkText?: string
  onSubscribe?: (email: string) => void
}

export interface ThemeToggleProps {
  isDark: boolean
  onToggle: () => void
}

export interface PaginationState {
  currentPage: number
}