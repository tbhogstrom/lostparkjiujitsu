export default function Schedule() {
  const schedule = {
    Monday: [
      { time: '6:00 AM - 7:00 AM', class: 'Fundamentals (Gi)', instructor: 'Head Instructor' },
      { time: '12:00 PM - 1:00 PM', class: 'Open Mat', instructor: 'All Levels' },
      { time: '6:00 PM - 7:00 PM', class: 'Kids Program (Ages 5-10)', instructor: 'Kids Director' },
      { time: '7:00 PM - 8:30 PM', class: 'Advanced (Gi)', instructor: 'Head Instructor' },
    ],
    Tuesday: [
      { time: '6:00 AM - 7:00 AM', class: 'No-Gi Fundamentals', instructor: 'Assistant Instructor' },
      { time: '12:00 PM - 1:00 PM', class: 'Fundamentals (Gi)', instructor: 'Head Instructor' },
      { time: '6:00 PM - 7:00 PM', class: 'Kids Program (Ages 11-14)', instructor: 'Kids Director' },
      { time: '7:00 PM - 8:30 PM', class: 'Competition Team', instructor: 'Head Instructor' },
    ],
    Wednesday: [
      { time: '6:00 AM - 7:00 AM', class: 'Fundamentals (Gi)', instructor: 'Head Instructor' },
      { time: '12:00 PM - 1:00 PM', class: 'Open Mat', instructor: 'All Levels' },
      { time: '6:00 PM - 7:00 PM', class: 'Kids Program (Ages 5-10)', instructor: 'Kids Director' },
      { time: '7:00 PM - 8:30 PM', class: 'Advanced (Gi)', instructor: 'Head Instructor' },
    ],
    Thursday: [
      { time: '6:00 AM - 7:00 AM', class: 'No-Gi Advanced', instructor: 'Head Instructor' },
      { time: '12:00 PM - 1:00 PM', class: 'Fundamentals (Gi)', instructor: 'Assistant Instructor' },
      { time: '6:00 PM - 7:00 PM', class: 'Kids Program (Ages 11-14)', instructor: 'Kids Director' },
      { time: '7:00 PM - 8:30 PM', class: 'Competition Team', instructor: 'Head Instructor' },
    ],
    Friday: [
      { time: '6:00 AM - 7:00 AM', class: 'Fundamentals (Gi)', instructor: 'Head Instructor' },
      { time: '12:00 PM - 1:00 PM', class: 'No-Gi All Levels', instructor: 'Assistant Instructor' },
      { time: '6:00 PM - 7:00 PM', class: 'Kids Program (All Ages)', instructor: 'Kids Director' },
      { time: '7:00 PM - 8:30 PM', class: 'Friday Night Fights (Open Mat)', instructor: 'All Levels' },
    ],
    Saturday: [
      { time: '8:00 AM - 9:30 AM', class: 'Advanced (Gi)', instructor: 'Head Instructor' },
      { time: '10:00 AM - 11:00 AM', class: 'Kids Program (All Ages)', instructor: 'Kids Director' },
      { time: '11:00 AM - 12:30 PM', class: 'Open Mat', instructor: 'All Levels' },
      { time: '2:00 PM - 4:00 PM', class: 'Competition Training', instructor: 'Head Instructor' },
    ],
    Sunday: [
      { time: '10:00 AM - 12:00 PM', class: 'Open Mat', instructor: 'All Levels' },
      { time: '12:00 PM - 2:00 PM', class: 'Specialty Workshop (Monthly)', instructor: 'Guest Instructors' },
    ],
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-red-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Class Schedule</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            We offer classes throughout the week to fit your schedule
          </p>
        </div>
      </section>

      {/* Schedule Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {Object.entries(schedule).map(([day, classes]) => (
              <div key={day} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-red-600 text-white px-6 py-4">
                  <h2 className="text-2xl font-bold">{day}</h2>
                </div>
                <div className="divide-y divide-gray-200">
                  {classes.map((classInfo, index) => (
                    <div
                      key={index}
                      className="px-6 py-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div className="flex-1">
                          <p className="text-sm text-gray-500 mb-1">{classInfo.time}</p>
                          <p className="text-lg font-semibold text-gray-900">{classInfo.class}</p>
                        </div>
                        <div className="mt-2 md:mt-0">
                          <span className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm">
                            {classInfo.instructor}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Notes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 border-l-4 border-red-600 p-6 rounded-r-lg">
            <h3 className="text-2xl font-bold mb-4">Important Notes</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <svg className="w-6 h-6 text-red-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Please arrive 10-15 minutes early for your first class to complete paperwork</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-red-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Gi classes require a traditional Brazilian Jiu Jitsu kimono (available for purchase at the gym)</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-red-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>No-Gi classes require athletic shorts and a rash guard (no pockets or zippers)</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-red-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Open Mat sessions are for all members to train freely and practice techniques</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-red-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Schedule is subject to change for holidays and special events - check our social media for updates</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
