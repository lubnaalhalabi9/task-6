import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import { toggleMenu, closeMenu, toggleTheme } from "../uiSlice";
import ThemeToggle from "./ThemeToggle";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import Links from "./Links";

const LINKS = [
  { label: "Blog", to: "/" },
  { label: "Projects", to: "/#projects" },
  { label: "About", to: "/#about" },
  { label: "Newsletter", to: "/newsletter" },
];

const Header = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { theme, isMenuOpen } = useSelector(
    (state: RootState) => state.ui
  );

  const isDark = theme === "dark";
  const textColor = isDark ? "text-white" : "text-[#1A1A1A]";
  const bgColor = isDark ? "bg-[#090D1F]" : "bg-white";

  return (
    <>
      <header className={`sticky top-0 z-50 w-full ${bgColor}`}>
        <div className="mx-auto flex h-20 items-center justify-between px-6 md:px-10 lg:px-25 pt-2.5 md:pt-5 lg:pt-7">

          {/* Logo */}
          <h1 className={`text-xl font-semibold ${textColor}`}>
            Your Name
          </h1>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-8">

            <nav className="flex items-center gap-6 text-sm">
              {LINKS.map((link) => (
                <Links
                  key={link.label}
                  to={link.to}
                  label={link.label}
                />
              ))}
            </nav>

            <ThemeToggle
              isDark={isDark}
              onToggle={() => dispatch(toggleTheme())}
            />

          </div>

          {/* Mobile Button */}
          <button
            onClick={() => dispatch(toggleMenu())}
            className={`lg:hidden ${textColor}`}
          >
            <HiOutlineBars3 size={28} />
          </button>

        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className={`fixed inset-0 z-50 lg:hidden ${bgColor}`}
        >
          <div className="flex h-full flex-col items-center justify-between py-12">

            <div className="flex flex-col items-center gap-10 mt-10">

              <h1 className={`text-2xl font-semibold ${textColor}`}>
                Your Name
              </h1>

              <nav className="flex flex-col items-center gap-6 text-sm font-medium">
                {LINKS.map((link) => (
                  <Links
                    key={link.label}
                    to={link.to}
                    label={link.label}
                    onClick={() => dispatch(closeMenu())}
                  />
                ))}
              </nav>

              <ThemeToggle
                isDark={isDark}
                onToggle={() => dispatch(toggleTheme())}
              />
            </div>

            <button
              onClick={() => dispatch(closeMenu())}
              className={`mb-4 ${textColor}`}
            >
              <HiOutlineXMark size={36} />
            </button>

          </div>
        </div>
      )}
    </>
  );
};

export default Header;