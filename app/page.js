import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center">
        <div className="w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4">
          A
        </div>
        <h1 className="text-3xl font-bold text-gray-800">Bhargavi Reddy</h1>
        <p className="text-blue-500 font-medium mt-1">Associate Full Stack Developer/Pastry chef</p>
        <p className="text-gray-500 mt-4">
          I love building beautiful web apps with Next.js and React.
          I love baking cakes/cookies
          Based in Bangalore 🇮🇳
        </p>

        <div className="flex justify-center gap-4 mt-6">
          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">React</span>
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Next.js</span>
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">Tailwind</span>
        </div>

        <Link
          href="/about"
          className="mt-8 inline-block bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition"
        >
          About Me →
        </Link>
      </div>
    </main>
  );
}