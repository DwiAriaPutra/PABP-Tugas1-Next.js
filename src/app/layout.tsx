import "./globals.css";
import Link from "next/link";
import CartIndicator from "@/components/CartIndicator";

export const metadata = {
  title: "My E-commerce App",
  description: "A simple e-commerce application boilerplate.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 p-4">
          <div className="container mx-auto flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-blue-600 hover:opacity-80 transition-opacity">
              WiiShopp!
            </Link>
            <div className="flex items-center space-x-8">
              <ul className="flex space-x-6 font-medium">
                <li>
                  <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="text-gray-700 hover:text-blue-600 transition-colors">
                    Products
                  </Link>
                </li>
                <li>
                  <Link href="/search" className="text-gray-700 hover:text-blue-600 transition-colors">
                    Search
                  </Link>
                </li>
              </ul>
              <div className="border-l border-gray-200 pl-8 h-6 flex items-center">
                <CartIndicator />
              </div>
            </div>
          </div>
        </nav>
        <div className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
