import Link from 'next/link';

export default function BlogCard({imgPath, articlePath, title, author, pubDate}) {
    return (
      <Link className="flex flex-col border-1/5 shadow-lg m-8 p-4 rounded-lg items-center hover:scale-105" href={articlePath} key={articlePath}>
        <img src={imgPath} alt={title} className="rounded-lg m-4" />
        <h2 className="text-xl font-bold mt-4">{title}</h2>
        <h3 className="text-xl mt-2">
            Por {author} {pubDate}
        </h3>
      </Link>
    );
  }