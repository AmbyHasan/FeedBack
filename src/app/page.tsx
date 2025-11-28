import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Welcome to True Feedback
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Get anonymous feedback from your friends, colleagues, and peers.
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Create your profile, share your unique link, and receive honest, anonymous messages 
            from anyone who knows your username.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/sign-up">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
                Get Started
              </Button>
            </Link>
            <Link href="/sign-in">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-gray-800 text-lg px-8 py-6">
                Sign In
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Anonymous</h3>
              <p className="text-gray-300">
                Receive completely anonymous messages. No one will know who sent what.
              </p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Easy to Share</h3>
              <p className="text-gray-300">
                Get your unique link and share it anywhere. Simple and straightforward.
              </p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Secure</h3>
              <p className="text-gray-300">
                Your privacy matters. All messages are securely stored and protected.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

