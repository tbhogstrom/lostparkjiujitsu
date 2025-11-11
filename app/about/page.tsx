export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-red-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">About Lost Park Jiu Jitsu</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            More than just a gym - we&apos;re a family dedicated to the art of Brazilian Jiu Jitsu
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Founded with a passion for Brazilian Jiu Jitsu and a commitment to excellence,
                  Lost Park Jiu Jitsu has become a cornerstone of the local martial arts community.
                </p>
                <p>
                  Our academy was built on the principle that BJJ is for everyone - from complete
                  beginners looking to learn self-defense, to competitive athletes seeking to refine
                  their craft at the highest levels.
                </p>
                <p>
                  We believe that the journey in Jiu Jitsu is as important as the destination.
                  Every class is an opportunity to improve, both on and off the mats.
                </p>
              </div>
            </div>
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
              <p className="text-gray-500 text-center px-4">Academy Photo Placeholder</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-red-600">Respect</h3>
              <p className="text-gray-700">
                We treat every member with dignity and respect, creating a safe and welcoming
                environment for all who walk through our doors.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-red-600">Excellence</h3>
              <p className="text-gray-700">
                We are committed to providing the highest quality instruction and continuously
                improving our techniques and teaching methods.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-red-600">Community</h3>
              <p className="text-gray-700">
                We foster a supportive community where members encourage each other and celebrate
                successes together, both big and small.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Instructors */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Meet Our Instructors</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gray-200 w-48 h-48 rounded-full mx-auto mb-4 flex items-center justify-center">
                <p className="text-gray-500">Instructor Photo</p>
              </div>
              <h3 className="text-xl font-bold mb-2">Head Instructor</h3>
              <p className="text-red-600 font-semibold mb-2">Black Belt</p>
              <p className="text-gray-600 text-sm">
                15+ years of experience competing and teaching at the highest levels of BJJ.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gray-200 w-48 h-48 rounded-full mx-auto mb-4 flex items-center justify-center">
                <p className="text-gray-500">Instructor Photo</p>
              </div>
              <h3 className="text-xl font-bold mb-2">Assistant Instructor</h3>
              <p className="text-red-600 font-semibold mb-2">Brown Belt</p>
              <p className="text-gray-600 text-sm">
                Specializes in fundamentals and helping new students develop proper technique.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gray-200 w-48 h-48 rounded-full mx-auto mb-4 flex items-center justify-center">
                <p className="text-gray-500">Instructor Photo</p>
              </div>
              <h3 className="text-xl font-bold mb-2">Kids Program Director</h3>
              <p className="text-red-600 font-semibold mb-2">Purple Belt</p>
              <p className="text-gray-600 text-sm">
                Dedicated to teaching children discipline, respect, and confidence through BJJ.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
