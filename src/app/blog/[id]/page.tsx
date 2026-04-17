import { blogs } from "@/app/data/blogData";
import { notFound } from "next/navigation";

export default async function BlogDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const blog = blogs.find((b) => b.id === id);

  if (!blog) return notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold">{blog.title}</h1>
      <p className="mt-2 text-gray-600">{blog.content}</p>
    </div>
  );
}
