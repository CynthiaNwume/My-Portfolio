"use client"

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-white text-black print:p-0">
      {/* Print button - hidden when printing */}
      <div className="print:hidden fixed top-4 right-4 z-50">
        <button
          onClick={() => window.print()}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
        >
          Print / Save as PDF
        </button>
      </div>

      {/* Resume container - standard letter size for printing */}
      <div className="max-w-[8.5in] mx-auto bg-white p-12 print:p-8">
        {/* Header Section */}
        <header className="text-center border-b-2 border-gray-300 pb-6 mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">EKENE CYNTHIA NWUME</h1>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-gray-700">
            <span>Toronto, ON</span>
            <span>•</span>
            <a href="tel:4377334141" className="hover:text-blue-600">
              (437) 733-4141
            </a>
            <span>•</span>
            <a href="mailto:chi.nwume@gmail.com" className="hover:text-blue-600">
              chi.nwume@gmail.com
            </a>
            <span>•</span>
            <a
              href="https://www.linkedin.com/in/ekene-nwume/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a
              href="https://github.com/CynthiaNwume"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600"
            >
              Github
            </a>
          </div>
        </header>

        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 border-b-2 border-gray-300 pb-2 mb-3">PROFESSIONAL SUMMARY</h2>
          <p className="text-gray-700 leading-relaxed">
            Full-Stack Developer with a Diploma in Computer Programming from Sheridan College. Proficient in React,
            Next.js, TypeScript, and Python, with hands-on experience developing full-stack applications and APIs. Adept
            at creating responsive, user-centric digital experiences with clean code and scalable architectures. Strong
            understanding of cloud integration, database design, and DevSecOps fundamentals. Passionate about building
            practical, data-driven solutions that improve everyday processes.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 border-b-2 border-gray-300 pb-2 mb-3">TECHNICAL SKILLS</h2>
          <div className="grid grid-cols-1 gap-2 text-sm">
            <div>
              <span className="font-semibold text-gray-900">Languages:</span>
              <span className="text-gray-700 ml-2">JavaScript (ES6+), TypeScript, Python, HTML5, CSS3, SQL</span>
            </div>
            <div>
              <span className="font-semibold text-gray-900">Frontend:</span>
              <span className="text-gray-700 ml-2">
                React, Next.js 14, React Native, Tailwind CSS, Framer Motion, Vite
              </span>
            </div>
            <div>
              <span className="font-semibold text-gray-900">Backend:</span>
              <span className="text-gray-700 ml-2">Node.js, Express.js, Supabase, Prisma ORM, REST APIs, GraphQL</span>
            </div>
            <div>
              <span className="font-semibold text-gray-900">Database:</span>
              <span className="text-gray-700 ml-2">PostgreSQL, MongoDB</span>
            </div>
            <div>
              <span className="font-semibold text-gray-900">DevOps & Tools:</span>
              <span className="text-gray-700 ml-2">Git, GitHub Actions (CI/CD), Docker, AWS (Lambda, S3), Linux</span>
            </div>
            <div>
              <span className="font-semibold text-gray-900">Other:</span>
              <span className="text-gray-700 ml-2">
                OpenAI API, Recharts, Chart.js, Agile/Scrum, UI/UX Design Principles
              </span>
            </div>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 border-b-2 border-gray-300 pb-2 mb-3">EDUCATION</h2>
          <div className="mb-4">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-lg font-semibold text-gray-900">Diploma in Computer Programming</h3>
              <span className="text-sm text-gray-600">Sept 2023 – Aug 2025</span>
            </div>
            <p className="text-gray-700 font-medium mb-2">Sheridan College – Trafalgar Campus, Oakville ON</p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
              <li>
                Completed comprehensive program covering full-stack development, database design, and modern web
                technologies.
              </li>
              <li>Hands-on experience with React, Next.js, Node.js, Python, TypeScript, and cloud platforms.</li>
              <li>
                Built and deployed multiple production-grade applications following agile and DevOps methodologies.
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 border-b-2 border-gray-300 pb-2 mb-3">EXPERIENCE</h2>

          <div className="mb-4">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-lg font-semibold text-gray-900">Freelance Full-Stack Developer</h3>
              <span className="text-sm text-gray-600">2022 – Present</span>
            </div>
            <p className="text-gray-700 font-medium mb-2">Toronto, ON | Self-Employed</p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
              <li>Designed and deployed full-stack web applications using React, Next.js, and Supabase.</li>
              <li>Built mobile-first UIs with Tailwind CSS and Framer Motion, enhancing user retention by 30%.</li>
              <li>Implemented RESTful APIs, Prisma ORM, and PostgreSQL for scalable data operations.</li>
              <li>Managed project deployment and automation using GitHub Actions and AWS.</li>
              <li>Delivered custom solutions for startups and individual clients on tight deadlines.</li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-lg font-semibold text-gray-900">Open Source Contributor</h3>
              <span className="text-sm text-gray-600">2021 – Present</span>
            </div>
            <p className="text-gray-700 font-medium mb-2">GitHub / Community Projects</p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
              <li>Contributed to React and Next.js ecosystem projects through bug fixes and feature development.</li>
              <li>Collaborated on TypeScript open-source tools and documentation updates.</li>
              <li>
                Participated in code reviews and shared technical insights with developer communities (2K+ followers).
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 border-b-2 border-gray-300 pb-2 mb-3">KEY PROJECTS</h2>

          <div className="mb-3">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-base font-semibold text-gray-900">Insights Board</h3>
              <span className="text-sm text-gray-600">Next.js, TypeScript, Supabase, Chart.js, React Query</span>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
              <li>
                Built a real-time analytics dashboard for tracking engagement, conversions, and traffic across multiple
                projects.
              </li>
              <li>Implemented dynamic charts and custom queries using React Query and Chart.js.</li>
              <li>Enabled users to make data-driven decisions, improving retention rates by 40%.</li>
            </ul>
          </div>

          <div className="mb-3">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-base font-semibold text-gray-900">Scalable URL Shortener</h3>
              <span className="text-sm text-gray-600">Next.js, Python, TypeScript, MongoDB, Prisma, Tailwind CSS</span>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
              <li>Developed a custom URL shortener with branded links, QR code generation, and click analytics.</li>
              <li>Optimized campaign tracking efficiency by 75% for users through intuitive UI and data logging.</li>
              <li>Designed RESTful API architecture and deployed frontend on Vercel.</li>
            </ul>
          </div>

          <div className="mb-3">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-base font-semibold text-gray-900">PantryPal</h3>
              <span className="text-sm text-gray-600">React Native, Python, PostgreSQL, OpenAI API</span>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
              <li>Created an AI-powered pantry management app suggesting recipes based on available ingredients.</li>
              <li>Reduced food waste by generating personalized meal plans from inventory data.</li>
              <li>Integrated OpenAI API for recipe generation and Python backend for data storage.</li>
            </ul>
          </div>

          <div className="mb-3">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-base font-semibold text-gray-900">VibeCast</h3>
              <span className="text-sm text-gray-600">
                React Native, Expo, TypeScript, OpenWeather API, Open-Meteo API
              </span>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
              <li>
                Built a vaporwave-styled mobile weather app featuring hourly and 7-day forecasts, outfit hints, and
                golden hour alerts.
              </li>
              <li>Implemented offline caching, animated visuals, and custom shareable weather cards.</li>
              <li>Enhanced user engagement and shareability through immersive UI design.</li>
            </ul>
          </div>
        </section>

        {/* Certifications remain the same */}
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 border-b-2 border-gray-300 pb-2 mb-3">CERTIFICATIONS</h2>
          <div className="text-sm text-gray-700 space-y-1">
            <div className="flex justify-between">
              <span>
                <span className="font-semibold">Responsive Web Design Certification</span> — freeCodeCamp
              </span>
              <span className="text-gray-600">2024</span>
            </div>
            <div className="flex justify-between">
              <span>
                <span className="font-semibold">JavaScript Algorithms and Data Structures</span> — freeCodeCamp
              </span>
              <span className="text-gray-600">2024</span>
            </div>
            <div className="flex justify-between">
              <span>
                <span className="font-semibold">Google Cloud Fundamentals: Core Infrastructure</span> — Google Cloud /
                Coursera
              </span>
              <span className="text-gray-600">2023</span>
            </div>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 border-b-2 border-gray-300 pb-2 mb-3">
            ADDITIONAL INFORMATION
          </h2>
          <p className="text-sm text-gray-700">Authorized to work in Canada</p>
          <p className="text-sm text-gray-700">Actively pursuing Full-Stack and Frontend Developer roles in Canada</p>
        </section>
      </div>

      {/* Print-specific styles */}
      <style jsx>{`
        @media print {
          @page {
            size: letter;
            margin: 0.5in;
          }
          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  )
}
