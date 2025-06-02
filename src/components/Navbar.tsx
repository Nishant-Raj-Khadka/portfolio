import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "@/context/ThemeContext";
import { useMusic, MoodType } from "@/context/MusicContext";
import { Moon, Sun, Volume1, VolumeX, Menu, ArrowDown } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { isPlaying, togglePlay, currentMood, setMood } = useMusic();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "#home" },
    { name: "About", path: "#about" },
    { name: "Resume", path: "#resume" },
    { name: "Certificates", path: "#certificates" },
    { name: "Projects", path: "#projects" },
    { name: "Contact", path: "#contact" },
  ];

  const moodOptions: { label: string; value: MoodType }[] = [
    { label: "Chill", value: "chill" },
    { label: "Motivational", value: "motivational" },
    { label: "Romantic", value: "romantic" },
    { label: "Sad", value: "sad" },
  ];

  // Function to handle navigation
  const handleNavigation = (path: string) => {
    if (path.startsWith("#")) {
      // For anchor links, use scrollIntoView
      const element = document.querySelector(path);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setIsMobileMenuOpen(false);
      }
    } else {
      // For page navigation, use navigate
      navigate(path);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/90 backdrop-blur-sm shadow-md py-2" : "py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between">
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => handleNavigation("/")}
          >
            <img
              src="https://res.cloudinary.com/dplvjyy58/image/upload/v1748861209/logo1_j7ygve.png"
              alt="Logo"
              className="h-8 w-auto object-contain"
            />
            <span className="text-xl md:text-2xl font-bold font-heading hover:text-accent transition-colors leading-none">
              Portfolio
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavigation(link.path)}
                className="nav-link"
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            {/* Music Controls */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <span className="sr-only">Music mood</span>
                  {isPlaying ? (
                    <Volume1 className="h-5 w-5" />
                  ) : (
                    <VolumeX className="h-5 w-5" />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={togglePlay}>
                  {isPlaying ? "Pause Music" : "Play Music"}
                </DropdownMenuItem>
                <DropdownMenuItem className="font-bold">Mood:</DropdownMenuItem>
                {moodOptions.map((mood) => (
                  <DropdownMenuItem
                    key={mood.value}
                    className={currentMood === mood.value ? "bg-accent/20" : ""}
                    onClick={() => setMood(mood.value)}
                  >
                    {mood.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme Toggle */}
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              <span className="sr-only">Toggle theme</span>
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="sr-only">Open menu</span>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavigation(link.path)}
                  className="nav-link px-0 py-2"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
