'use client';
import blogData from 'data/blogData.json';

export default function BlogArticlePage({ params }) {
  const { slug } = params;
  const article = blogData[`./${slug}`];

  if (!article) {
    return <div>Artículo no encontrado</div>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div
        className="flex bg-cover bg-center h-50 w-full items-center justify-center"
        style={{ backgroundImage: "url('/home/carousel-1.png')" }}
      >
        <h1 className='bg-white p-4 m-4 rounded-lg w-4/5 text-3xl text-body text-center font-bold'>{article.title}</h1>
      </div>
      <div className='flex flex-row text-xl justify-around px-4'>
        <p><strong>Autor:</strong> {article.author}</p>
        <p><strong>Fecha de publicación:</strong> {article.pubDate}</p>
      </div>
      <div className="p-8 text-xl">
        <img src={article.imgPath} alt={article.title} className="float-left mr-4 mb-2 w-48 rounded-lg" />
        <p>{article.content}</p>
        
      </div>
    </div>
  );
}
