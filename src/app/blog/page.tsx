import Link from "next/link";
import { blogs } from "../data/blogData";

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">
        Blog Posts
      </h1>

      <div className="grid gap-6">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white p-5 rounded-lg shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-2">{blog.title}</h2>

            <p className="text-gray-600 mb-3">{blog.content.slice(0, 80)}...</p>

            <Link
              href={`/blog/${blog.id}`}
              className="text-blue-500 font-medium hover:underline"
            >
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
