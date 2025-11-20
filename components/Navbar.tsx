import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import CartDrawer from "./CartDrawer";
import digibazaarLogo from "@/assets/digibazaar.png";
import { useSupabaseAuth } from "../contexts/SupabaseProvider";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useSupabaseAuth();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Tools", path: "/store" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Docs", path: "/docs" },
  ];

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 px-4 pt-4 animate-fade-in-down">
      <div className="max-w-7xl mx-auto">
        <div
          className={`
            relative rounded-full px-6 py-3
            bg-background/40 backdrop-blur-xl
            border border-white/10
            transition-all duration-300
            ${isScrolled ? "shadow-navbar" : "shadow-lg"}
          `}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-logo rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-brand flex items-center justify-center shadow-logo-glow overflow-hidden p-1">
                  <img
                    src={digibazaarLogo}
                    alt="DigiBazaar"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
              <span className="logo-font logo-gradient text-xl sm:text-2xl tracking-tight">
                DigiBazaar
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`
                    text-sm font-medium transition-all duration-200
                    hover:scale-105 hover:text-[#00ffcc]
                    ${
                      isActive(link.path)
                        ? "text-[#00ffcc] font-semibold"
                        : "text-[#d0d0d0]"
                    }
                  `}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2 lg:gap-3">
              <CartDrawer />

              {user ? (
                <>
                  <Button
                    onClick={() => navigate("/account")}
                    size="sm"
                    className="
                      rounded-full bg-transparent text-[#00ffcc]
                      border-[#00ffcc]/30 hover:bg-[#00ffcc]/10
                      hover:border-[#00ffcc]/50 transition-all font-medium
                    "
                  >
                    {user?.user_metadata?.full_name || user?.email?.split("@")[0]}
                  </Button>

                  <Button
                    onClick={logout}
                    size="sm"
                    className="
                      rounded-full bg-red-500/90 text-white font-semibold
                      hover:bg-red-500 shadow-lg shadow-red-500/20
                    "
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    size="sm"
                    onClick={() => navigate("/auth")}
                    variant="outline"
                    className="
                      rounded-full border-[#00ffcc]/30 bg-transparent
                      text-[#00ffcc] hover:bg-[#00ffcc]/10
                      hover:border-[#00ffcc]/50 font-medium
                    "
                  >
                    Login
                  </Button>

                  <Button
                    size="sm"
                    onClick={() => navigate("/auth")}
                    className="
                      rounded-full bg-gradient-brand text-white font-semibold
                      hover:shadow-[0_0_25px_rgba(0,255,204,0.5)]
                    "
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </div>

            {/* Mobile */}
            <div className="md:hidden flex items-center gap-2">
              <CartDrawer />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-full hover:bg-white/5 transition-colors"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6 text-[#d0d0d0]" />
                ) : (
                  <Menu className="h-6 w-6 text-[#d0d0d0]" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 mt-2 rounded-3xl bg-background/95 backdrop-blur-xl border border-white/10 shadow-navbar overflow-hidden animate-fade-in">
              <div className="flex flex-col p-6 space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`
                      text-base font-medium transition-colors py-2.5 px-3 rounded-lg
                      ${
                        isActive(link.path)
                          ? "text-[#00ffcc] bg-[#00ffcc]/10 font-semibold"
                          : "text-[#d0d0d0] hover:text-[#00ffcc] hover:bg-white/5"
                      }
                    `}
                  >
                    {link.name}
                  </Link>
                ))}

                <div className="flex flex-col space-y-3 pt-4 border-t border-white/10">
                  {user ? (
                    <>
                      <Button
                        onClick={() => {
                          navigate("/account");
                          setIsMenuOpen(false);
                        }}
                        className="w-full rounded-full border-[#00ffcc]/30 text-[#00ffcc] bg-transparent"
                      >
                        Username : {user?.user_metadata?.full_name || user?.email?.split("@")[0]}
                      </Button>

                      <Button
                        onClick={() => {
                          logout();
                          setIsMenuOpen(false);
                        }}
                        className="w-full rounded-full bg-red-500 text-white"
                      >
                        Logout
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        onClick={() => {
                          navigate("/auth");
                          setIsMenuOpen(false);
                        }}
                        variant="outline"
                        className="w-full rounded-full border-[#00ffcc]/30 text-[#00ffcc]"
                      >
                        Login
                      </Button>

                      <Button
                        onClick={() => {
                          navigate("/auth");
                          setIsMenuOpen(false);
                        }}
                        className="w-full rounded-full bg-gradient-brand text-white"
                      >
                        Sign Up
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
