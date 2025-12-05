"use client";

import ScrambledText from "@/components/ScrambledText";

export default function Skills() {
  const skills = [
    { name: "React", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "TypeScript", level: 80 },
    { name: "Tailwind CSS", level: 88 },
    { name: "Node.js", level: 75 },
  ];

  return (
    <section className="w-full min-h-screen flex items-center bg-gray-50 text-black px-8 md:px-16">
      <div className="w-full max-w-4xl mx-auto py-24">
        <div className="text-center mb-8">
          <ScrambledText className="!text-6xl md:!text-8xl !font-extrabold tracking-tight" radius={80} duration={1} speed={0.5}>
            Habilidades
          </ScrambledText>
        </div>

        <div className="space-y-6">
          {skills.map((s) => (
            <div key={s.name}>
              <div className="flex justify-between mb-1">
                <span className="font-medium">{s.name}</span>
                <span className="text-sm text-gray-600">{s.level}%</span>
              </div>

              <div className="w-full bg-gray-200 h-3 rounded">
                <div
                  className="h-3 bg-black rounded"
                  style={{ width: `${s.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
