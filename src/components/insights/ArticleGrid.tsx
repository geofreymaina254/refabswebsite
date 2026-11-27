import { articles } from '@/data/insights'
import ArticleCard from './ArticleCard'

export default function ArticleGrid() {
  return (
    // On two-column tablet widths the last card is hidden so the grid stays even.
    <div className="grid grid-cols-1 gap-[25px] sm:grid-cols-2 sm:max-md:[&>article:last-child]:hidden md:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard key={article.title} article={article} />
      ))}
    </div>
  )
}
