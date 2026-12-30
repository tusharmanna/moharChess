import Image from "next/image";
import Link from "next/link";
import { generateMetadata as generateMeta } from "@/lib/metadata";

export const metadata = generateMeta({
  title: "About Us - Unlocking Potential Through Chess Education",
  description: "Meet Mohua Maity, Founder & CEO of MoharChess. Over 12 years of chess teaching experience, VP of Georgia Chess Association, serving Suwanee, Johns Creek, Alpharetta & Atlanta.",
  keywords: "mohua maity, moharchess founder, georgia chess association, chess instructor Suwanee, chess teacher Johns Creek, chess school Alpharetta, chess coach Cumming GA, chess education Atlanta Georgia",
  ogImage: "/images/Mohua.jpg"
});

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-white">
      {/* Main Content Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header with Navigation */}
          <div className="flex justify-between items-center mb-8">
            <div className="text-gray-600">
              <Link href="/" className="hover:text-orange-400 transition-colors">Home</Link>
              <span className="mx-2">»</span>
              <span>About Us</span>
            </div>
            <div className="text-gray-600 text-sm">1/2</div>
          </div>

          {/* Main Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-6xl font-bold text-teal-800 mb-6 leading-tight">
              <span className="text-orange-400">&apos;Unlocking Potential Through Chess Education&apos;</span>
            </h1>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Side - Photo and Info */}
            <div className="space-y-6">
              {/* Photo */}
              <div className="flex justify-center lg:justify-start">
                <div className="relative">
                  <Image
                    src="/images/Mohua.jpg"
                    alt="Mohua Maity"
                    width={400}
                    height={400}
                    className="rounded-lg shadow-2xl"
                  />
                </div>
              </div>

              {/* Name and Title */}
              <div className="text-center lg:text-left">
                <h2 className="text-2xl font-bold text-teal-800 mb-2">
                  MOHUA MAITY
                </h2>
                <p className="text-lg text-orange-400 font-semibold">
                  FOUNDER & CEO, MOHAR CHESS ACADEMY
                </p>
                <p className="text-gray-600 mt-2">
                  Vice President, Georgia Chess Association
                </p>
              </div>

              {/* About Mohua */}
              <div className="text-gray-700 text-sm leading-relaxed">
                <p className="mb-4">
                  Mohua has been teaching chess for over 12 years and is dedicated to promoting the game across all ages. She has organized scholastic state-level team tournaments for under the Georgia Chess Association, where she currently serves as Vice President.
                </p>
                <p className="mb-4">
                  A certified Tournament Director and SafeSport-trained professional, she has also represented the Georgia Chess Association as a delegate at US Chess conferences.
                </p>
                <p>
                  Through Mohar Chess, Mohua runs tournaments, leads after-school clubs and summer camps, conducts workshops for senior living communities, and has organized fundraising tournaments in collaboration with Indian associations, making chess accessible, impactful, and community-driven.
                </p>
              </div>
            </div>

            {/* Right Side - Who Should Join */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-teal-800 mb-4">Who Should Join:</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">•</span>
                  <span>Students seeking to develop strategic thinking and analytical skills</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">•</span>
                  <span>Parents looking for quality chess education for their children</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">•</span>
                  <span>Adults wanting to learn chess or improve their game</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">•</span>
                  <span>Senior citizens interested in cognitive stimulation through chess</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">•</span>
                  <span>Special needs children and their families seeking therapeutic chess programs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">•</span>
                  <span>Competitive players targeting USCF-rated tournaments</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">•</span>
                  <span>Schools and organizations wanting chess programs</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Meet Our Team */}
          <section aria-labelledby="meet-our-team-heading" className="mt-16">
            <div className="text-center mb-10">
              <h2 id="meet-our-team-heading" className="text-3xl lg:text-4xl font-bold text-teal-800 mb-4">
                Meet Our Team
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Dedicated professionals passionate about helping every student grow through chess.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Venkata Pullabhotla */}
              <article className="bg-gray-50 rounded-xl border border-gray-200 p-6 flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-teal-800 text-white flex items-center justify-center text-xl font-bold">
                    VP
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-teal-800">Venkata Pullabhotla</h3>
                    <p className="text-orange-400 font-semibold text-sm">
                      USCF Candidate Master | Chess Instructor
                    </p>
                  </div>
                </div>
                <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
                  <p>
                    Venkata is an accomplished chess player with a current USCF rating of 2075 and a peak rating of 2190, ranking in the 99th percentile nationally. He has consistently ranked among the top 50 players in his age group in the United States over the past eight years.
                  </p>
                  <p>
                    With nearly a decade of coaching experience, he has served as Head Coach at Complete Chess, taught at several Houston-area schools and raised over $9,000 for charity through chess camps.
                  </p>
                  <p>
                    A senior pre-med student at Rice University, Venkata serves as Vice President of the Rice Undergraduate Chess Club, a member of the US Chess Senior Committee, Co-founder of the Pathways Youth Committee, and Assistant Vice President of the Texas Chess Association.
                  </p>
                  <p>
                    He is passionate about developing young chess players through strategic thinking, discipline, confidence and a lifelong love for the game.
                  </p>
                </div>
              </article>

              {/* Varsha Chintal */}
              <article className="bg-gray-50 rounded-xl border border-gray-200 p-6 flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-orange-400 text-white flex items-center justify-center text-xl font-bold">
                    VC
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-teal-800">Varsha Chintal</h3>
                    <p className="text-orange-400 font-semibold text-sm">
                      Academy Administrator
                    </p>
                  </div>
                </div>
                <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
                  <p>
                    Varsha oversees the administrative operations of Mohar Chess Academy, ensuring a smooth and welcoming experience for students, parents and coaches.
                  </p>
                  <div>
                    <p className="font-semibold text-gray-800 mb-1">Key Responsibilities:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Student enrollment and registration</li>
                      <li>Class scheduling and attendance management</li>
                      <li>Parent communication and support</li>
                      <li>Fee collection and payment tracking</li>
                      <li>Coordination with coaches and instructors</li>
                      <li>Tournament, workshop and camp registrations</li>
                      <li>Membership management</li>
                      <li>Academy event coordination</li>
                      <li>Day-to-day administrative operations</li>
                    </ul>
                  </div>
                  <p>
                    With her warm, approachable nature and dedication, Varsha strives to make every student and parent feel welcomed, supported and valued as part of the Mohar Chess family.
                  </p>
                </div>
              </article>
            </div>
          </section>

          {/* Call to Action Bar */}
          <div className="mt-12">
            <div className="bg-orange-500 text-white text-center py-4 px-8 rounded-lg">
              <h3 className="text-xl font-bold">Join Our Chess Community</h3>
            </div>
            <div className="text-center mt-4">
              <p className="text-gray-700 text-lg">Hosted By: Mohar Chess Academy</p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="text-gray-700">
              <div className="text-2xl mb-2">📞</div>
              <h4 className="font-bold mb-2">PHONE</h4>
              <p>(770) 815-8221</p>
            </div>
            <div className="text-gray-700">
              <div className="text-2xl mb-2">📧</div>
              <h4 className="font-bold mb-2">EMAIL</h4>
              <p>chess@mohar.org</p>
            </div>
            <div className="text-gray-700">
              <div className="text-2xl mb-2">📍</div>
              <h4 className="font-bold mb-2">LOCATION</h4>
              <p>SUWANEE, GA</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-teal-800 mb-4">
            Ready to Start Your Chess Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Experience individualized chess training that develops discipline, analytical skills, and confidence. Join our community today!
          </p>
          <div className="flex justify-center">
            <Link
              href="/contact-us"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-300"
            >
              Contact Us Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
