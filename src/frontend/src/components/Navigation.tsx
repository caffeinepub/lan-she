import { Link, useNavigate } from '@tanstack/react-router';
import { Menu, X, Heart } from 'lucide-react';
import { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { useGetCallerUserProfile } from '../hooks/useGetCallerUserProfile';
import { useWishlist } from '../hooks/useWishlist';
import LoginButton from './auth/LoginButton';
import { Button } from './ui/button';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { identity } = useInternetIdentity();
  const { data: isAdmin } = useIsCallerAdmin();
  const { data: userProfile } = useGetCallerUserProfile();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;
  const wishlistCount = wishlist?.length || 0;

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex items-center justify-between px-4 py-4 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="/assets/generated/elan-she-logo.dim_400x120.png"
            alt="Èlan She"
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            to="/products"
            className="font-serif text-sm tracking-wide transition-colors hover:text-primary"
          >
            COLLECTION
          </Link>
          <Link
            to="/about"
            className="font-serif text-sm tracking-wide transition-colors hover:text-primary"
          >
            ABOUT
          </Link>
          {isAuthenticated && isAdmin && (
            <Link
              to="/admin"
              className="font-serif text-sm tracking-wide transition-colors hover:text-primary"
            >
              ADMIN
            </Link>
          )}
          {isAuthenticated && (
            <>
              <Link
                to="/profile"
                className="font-serif text-sm tracking-wide transition-colors hover:text-primary"
              >
                {userProfile?.name || 'PROFILE'}
              </Link>
              <button
                onClick={() => navigate({ to: '/wishlist' })}
                className="relative transition-colors hover:text-primary"
              >
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                    {wishlistCount}
                  </span>
                )}
              </button>
            </>
          )}
          <LoginButton />
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border/40 bg-background md:hidden">
          <div className="container mx-auto flex flex-col gap-4 px-4 py-6">
            <Link
              to="/products"
              className="font-serif text-sm tracking-wide transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              COLLECTION
            </Link>
            <Link
              to="/about"
              className="font-serif text-sm tracking-wide transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              ABOUT
            </Link>
            {isAuthenticated && isAdmin && (
              <Link
                to="/admin"
                className="font-serif text-sm tracking-wide transition-colors hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                ADMIN
              </Link>
            )}
            {isAuthenticated && (
              <>
                <Link
                  to="/profile"
                  className="font-serif text-sm tracking-wide transition-colors hover:text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {userProfile?.name || 'PROFILE'}
                </Link>
                <Link
                  to="/wishlist"
                  className="flex items-center gap-2 font-serif text-sm tracking-wide transition-colors hover:text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  WISHLIST {wishlistCount > 0 && `(${wishlistCount})`}
                </Link>
              </>
            )}
            <div className="pt-2">
              <LoginButton />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
