export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="container-custom py-24">
        <h1 className="text-center mb-6">
          Welcome to the new standard in customer service
        </h1>
        <p className="text-center text-xl text-gray-600 max-w-3xl mx-auto">
          Push your resolution rates to new heights with AI-powered customer
          support.
        </p>
        <div className="flex justify-center gap-4 mt-8">
          <button className="bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
            Start for free
          </button>
          <button className="bg-secondary text-dark px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
            Contact sales
          </button>
        </div>
      </div>
    </main>
  )
}
