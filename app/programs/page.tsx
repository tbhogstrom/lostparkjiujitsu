export default function Programs() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-red-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Our Programs</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Find the perfect program for your skill level and goals
          </p>
        </div>
      </section>

      {/* Fundamentals Program */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-red-600">Fundamentals</h2>
              <p className="text-xl text-gray-700 mb-6">
                Perfect for beginners and those looking to solidify their foundation
              </p>
              <div className="space-y-4 text-gray-700">
                <p>
                  Our Fundamentals program is designed for students who are new to Brazilian Jiu Jitsu
                  or have less than two years of experience. This program focuses on building a strong
                  foundation of core techniques and positions.
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Learn essential positions and movements</li>
                  <li>Develop proper technique and form</li>
                  <li>Understand fundamental concepts and principles</li>
                  <li>Safe, controlled training environment</li>
                  <li>Build confidence and fitness</li>
                </ul>
              </div>
            </div>
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
              <p className="text-gray-500 text-center px-4">Fundamentals Class Photo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Program */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center order-2 md:order-1">
              <p className="text-gray-500 text-center px-4">Advanced Class Photo</p>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-bold mb-6 text-red-600">Advanced Training</h2>
              <p className="text-xl text-gray-700 mb-6">
                Take your skills to the next level with complex techniques
              </p>
              <div className="space-y-4 text-gray-700">
                <p>
                  Our Advanced program is for experienced students looking to refine their techniques
                  and expand their game. Classes feature complex movements, strategy development, and
                  high-level sparring.
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Advanced techniques and combinations</li>
                  <li>Strategic game planning</li>
                  <li>Intense live training sessions</li>
                  <li>Position-specific drilling</li>
                  <li>Prepare for higher belt ranks</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competition Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-red-600">Competition Team</h2>
              <p className="text-xl text-gray-700 mb-6">
                Train like a champion, compete like a warrior
              </p>
              <div className="space-y-4 text-gray-700">
                <p>
                  Our Competition Team is for dedicated students who want to test their skills in
                  tournaments. This program includes specialized training focused on match preparation,
                  strategy, and competitive mindset.
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Tournament preparation and strategy</li>
                  <li>Intensive drilling and conditioning</li>
                  <li>Match analysis and game planning</li>
                  <li>Mental preparation techniques</li>
                  <li>Team support and coaching at events</li>
                </ul>
              </div>
            </div>
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
              <p className="text-gray-500 text-center px-4">Competition Team Photo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Kids Program */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center order-2 md:order-1">
              <p className="text-gray-500 text-center px-4">Kids Class Photo</p>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-bold mb-6 text-red-600">Kids Program</h2>
              <p className="text-xl text-gray-700 mb-6">
                Ages 5-14: Building champions for life
              </p>
              <div className="space-y-4 text-gray-700">
                <p>
                  Our Kids Program teaches children the fundamentals of Brazilian Jiu Jitsu while
                  developing important life skills like discipline, respect, and confidence in a fun,
                  safe environment.
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Age-appropriate technique instruction</li>
                  <li>Character development and discipline</li>
                  <li>Bully prevention and self-defense</li>
                  <li>Fitness and coordination</li>
                  <li>Fun, engaging classes</li>
                  <li>Positive role models and mentorship</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* No-Gi Program */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-red-600">No-Gi / Submission Grappling</h2>
            <p className="text-xl text-gray-700 mb-6">
              Fast-paced grappling without the traditional gi
            </p>
            <div className="space-y-4 text-gray-700 text-left">
              <p>
                Our No-Gi program focuses on submission grappling without the traditional kimono.
                This style emphasizes speed, athleticism, and modern techniques that translate well
                to MMA and self-defense situations.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <ul className="list-disc list-inside space-y-2">
                  <li>Wrestling-based takedowns</li>
                  <li>Leg lock systems</li>
                  <li>Modern guard passing</li>
                </ul>
                <ul className="list-disc list-inside space-y-2">
                  <li>Dynamic transitions</li>
                  <li>Submission chains</li>
                  <li>Athletic conditioning</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
