export const dynamic = "force-static";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-xl text-center">
        <h1 className="text-3xl font-semibold">Static export ready</h1>
        <p className="text-gray-600 mt-4">
          This build targets S3 static website hosting.
        </p>
        <p className="mt-6">
          <a className="text-blue-600 underline" href="/conversation/demo">
            View demo conversation
          </a>
        </p>
      </div>
    </main>
  );
}