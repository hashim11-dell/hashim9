export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-blue-100 p-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to my page
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Ye myra home page aor nextjs15 ka project h
        </p>

        <img
          src="/pic.jpg"
          alt="ai studen"
          className="w-96 rounded-lg shadow-lg mx-auto"
        />
      </div>
    </main>
  );
}
