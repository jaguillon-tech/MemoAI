export const dynamic = "force-static";

export default function Page() {
  return (
    <main className="min-h-screen p-8">
      <a href="/" className="text-blue-600 underline">&larr; Home</a>
      <h1 className="text-2xl font-semibold mt-4">Conversation: demo</h1>
      <p className="text-gray-600 mt-2">
        Static placeholder page exported for S3.
      </p>
    </main>
  );
}