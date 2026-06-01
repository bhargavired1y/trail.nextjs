import Link from "next/link";

export default function About() {
  const skills = [
    { name: "HTML & CSS", level: "90%" },
    { name: "JavaScript", level: "80%" },
    { name: "React", level: "75%" },
    { name: "Next.js", level: "70%" },
  ];

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">About Me</h1>
        <p className="text-gray-500 mb-6">Here are my skills and experience.</p>

        <div className="space-y-4">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                <span>{skill.name}</span>
                <span>{skill.level}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: skill.level }}
                />
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/"
          className="mt-8 inline-block bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-gray-900 transition"
        >
          ← Back Home
        </Link>
      </div>
    </main>
  );
}