import Link from 'next/link';

export default function Pricing() {
  const plans = [
    {
      name: 'Limited',
      price: '$99',
      period: 'per month',
      features: [
        '2 classes per week',
        'Access to fundamentals classes',
        'Open mat access (limited)',
        'Online learning resources',
        'Beginner-friendly environment',
      ],
      popular: false,
    },
    {
      name: 'Unlimited',
      price: '$159',
      period: 'per month',
      features: [
        'Unlimited classes',
        'All program access (Gi & No-Gi)',
        'Full open mat access',
        'Online learning resources',
        'Competition team eligible',
        'Guest instructor seminars',
        'Discount on private lessons',
      ],
      popular: true,
    },
    {
      name: 'Family',
      price: '$249',
      period: 'per month',
      features: [
        '2 family members unlimited',
        'All program access',
        'Kids program included',
        'Full open mat access',
        'Online learning resources',
        'Priority registration for events',
        'Discount on additional family members',
      ],
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-red-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Membership Pricing</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Flexible membership options to fit your goals and budget
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-lg shadow-xl overflow-hidden transform hover:scale-105 transition-transform ${
                  plan.popular ? 'ring-4 ring-red-600' : ''
                }`}
              >
                {plan.popular && (
                  <div className="bg-red-600 text-white text-center py-2 font-bold">
                    MOST POPULAR
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-3xl font-bold text-center mb-2">{plan.name}</h3>
                  <div className="text-center mb-6">
                    <span className="text-5xl font-bold text-red-600">{plan.price}</span>
                    <span className="text-gray-600 ml-2">{plan.period}</span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg
                          className="w-6 h-6 text-green-500 mr-2 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`block w-full text-center py-3 px-6 rounded-lg font-bold transition-colors ${
                      plan.popular
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Options */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Additional Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Private Lessons</h3>
              <p className="text-4xl font-bold text-red-600 mb-4">$75/hour</p>
              <p className="text-gray-700 mb-4">
                One-on-one instruction tailored to your specific goals and needs.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• Personalized curriculum</li>
                <li>• Flexible scheduling</li>
                <li>• Rapid skill development</li>
                <li>• Competition preparation</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Kids Program Only</h3>
              <p className="text-4xl font-bold text-red-600 mb-4">$89/month</p>
              <p className="text-gray-700 mb-4">
                Dedicated kids classes for ages 5-14 with age-appropriate instruction.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• 2-3 classes per week</li>
                <li>• Character development</li>
                <li>• Bully prevention</li>
                <li>• Positive environment</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Free Trial CTA */}
      <section className="py-20 bg-red-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">Try Us Risk-Free</h2>
          <p className="text-xl mb-8">
            Start with a free 7-day trial - no credit card required. Experience our classes,
            meet our instructors, and see if we&apos;re the right fit for you.
          </p>
          <Link
            href="/contact"
            className="bg-white text-red-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg transition-colors duration-200 text-lg inline-block"
          >
            Claim Your Free Trial
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-2">Is there a contract?</h3>
              <p className="text-gray-700">
                No long-term contracts required. We offer month-to-month memberships with a
                30-day cancellation notice.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-2">What&apos;s included in the membership?</h3>
              <p className="text-gray-700">
                Your membership includes all classes within your plan level, access to open mat
                sessions, and online learning resources.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-2">Do I need to buy a gi right away?</h3>
              <p className="text-gray-700">
                No. We have loaner gis available for your first few classes. We recommend
                purchasing your own gi once you&apos;re committed to training.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-2">Can I freeze my membership?</h3>
              <p className="text-gray-700">
                Yes, we offer membership freezes for up to 60 days per year for medical reasons,
                travel, or other circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
