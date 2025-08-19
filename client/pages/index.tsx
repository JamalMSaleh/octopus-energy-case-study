import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (

    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <figure className="mb-8">
            <Image src="/octopus-logo.svg" alt="Octopus Energy Logo" width={200} height={60} className="mx-auto" />
          </figure>
          <h1 className="text-3xl font-bold mb-4">Welcome to the Octopus Energy Frontend code test!</h1>
          <p className="text-lg text-gray-600 mb-8">
            Get started by visiting the{" "}
            <Link href="/product" className="text-blue-600 hover:underline">
              <code>/product</code>
            </Link>{" "}
            URL and editing <code>app/product/page.tsx</code>
          </p>
          <Link
            href="/product"
            className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
          >
            View Product
          </Link>
        </div>
      </div>
    </main>
  );
}
