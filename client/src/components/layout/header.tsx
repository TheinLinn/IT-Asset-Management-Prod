import { Laptop } from "lucide-react";
import { Link, useLocation } from "wouter";

export function Header() {
  const [location] = useLocation();
  
  const isActive = (path: string) => {
    if (path === "/dashboard" && (location === "/" || location === "/dashboard")) {
      return true;
    }
    return location === path;
  };

  return (
    <header className="bg-surface shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <Laptop className="text-primary text-2xl h-8 w-8" />
            </div>
            <h1 className="text-xl font-semibold text-gray-900">IT Asset Manager</h1>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <Link href="/dashboard">
              <span className={isActive("/dashboard") 
                ? "text-primary font-medium border-b-2 border-primary pb-1 cursor-pointer" 
                : "text-gray-600 hover:text-primary transition-colors cursor-pointer"}>
                Dashboard
              </span>
            </Link>
            <Link href="/assets">
              <span className={isActive("/assets") 
                ? "text-primary font-medium border-b-2 border-primary pb-1 cursor-pointer" 
                : "text-gray-600 hover:text-primary transition-colors cursor-pointer"}>
                Assets
              </span>
            </Link>
            <Link href="/reports">
              <span className={isActive("/reports") 
                ? "text-primary font-medium border-b-2 border-primary pb-1 cursor-pointer" 
                : "text-gray-600 hover:text-primary transition-colors cursor-pointer"}>
                Reports
              </span>
            </Link>
            <Link href="/settings">
              <span className={isActive("/settings") 
                ? "text-primary font-medium border-b-2 border-primary pb-1 cursor-pointer" 
                : "text-gray-600 hover:text-primary transition-colors cursor-pointer"}>
                Settings
              </span>
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="md:hidden text-gray-600 hover:text-primary">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="hidden md:flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">JD</span>
              </div>
              <span className="text-sm font-medium text-gray-700">John Doe</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
