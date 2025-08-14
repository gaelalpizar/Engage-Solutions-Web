import Link from 'next/link';
import blogData from 'data/blogData.json';
import BlogCard from './BlogCard';

export default function BlogNavigationPage() {
  return (
    <div className='grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1'>
      {Object.entries(blogData).map(([path, article]) => (
          <BlogCard
          key={path}
            articlePath={`/blog/${path.replace('./', '')}`}
            imgPath={article.imgPath}
            title={article.title}
            author={article.author}
            pubDate={article.pubDate}
          />
      ))}
    </div>
  );
}
