import { ArrowUpRight } from 'lucide-react'
import { news, reviewedOn } from '../../data/sonData'

export function NewsSection() {
  return (
    <section id="news" className="news pad" aria-labelledby="news-heading">
      <div className="section-top">
        <h2 id="news-heading">News</h2>
        <span>Last checked {reviewedOn}</span>
      </div>
      {news.map(item =>
        <a key={item.url} href={item.url} target="_blank" rel="noreferrer">
          <time dateTime={item.published}>{item.date}</time>
          <strong>{item.title}</strong>
          <span>{item.publisher}</span>
          <ArrowUpRight aria-hidden="true"/>
        </a>
      )}
    </section>
  )
}
