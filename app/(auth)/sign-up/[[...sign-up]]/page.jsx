
import { SignUp } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Users, Award, Brain } from "lucide-react";

export default function Page() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="lg:grid lg:min-h-screen lg:grid-cols-12">

        {/* Left Side */}
        <section className="relative flex flex-col justify-center bg-gradient-to-br from-purple-600 via-blue-600 to-purple-800 lg:col-span-5 lg:h-full xl:col-span-6">
          <div className="absolute inset-0 bg-black/20"></div>

          <div className="relative p-8 lg:p-12 text-white">

            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-white rounded-xl blur opacity-75"></div>
                <div className="relative bg-white p-3 rounded-xl">
                  <Image src="/chart-donut.svg" alt="FinTrack Logo" width={32} height={32} />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-white">FinTrack</span>
                <Sparkles className="w-6 h-6 text-yellow-300" />
              </div>
            </Link>

            {/* Hero */}
            <div className="max-w-lg">
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Start Your
                <span className="block text-yellow-300">Financial Journey</span>
              </h1>

              <p className="text-xl text-purple-100 mb-8">
                Join our community of smart savers and take the first step towards financial freedom.
              </p>

              {/* Features */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Users className="text-yellow-300" />
                  <span>Community of smart savers</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Award className="text-yellow-300" />
                  <span>Achievements</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Brain className="text-yellow-300" />
                  <span>AI insights</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Right Side */}
        <main className="flex items-center justify-center px-8 py-8 sm:px-12 lg:col-span-7 lg:px-16 lg:py-12 xl:col-span-6">
          <div className="w-full max-w-md">

            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h2>
              <p className="text-gray-600">Start your journey today</p>
            </div>

            <div className="flex justify-center">
              <SignUp
                routing="path"
                path="/sign-up"
                appearance={{
                  elements: {
                    formButtonPrimary:
                      "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700",
                    card: "shadow-2xl border-0",
                    headerTitle: "hidden",
                    headerSubtitle: "hidden",
                  },
                }}
              />
            </div>

            <div className="text-center mt-8">
              <Link href="/sign-in" className="text-purple-600 hover:text-purple-700 font-medium">
                Sign in here
              </Link>
            </div>

          </div>
        </main>

      </div>
    </section>
  );
}
