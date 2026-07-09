import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { useWishlist } from '../context/WishlistContext';

// Derive monogram initials from a product name
function getInitials(name = '') {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

// Stable accent hue derived from product id so it never changes between renders
function hueFromId(id) {
  const str = String(id);
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) & 0xffffffff;
  }
  return Math.abs(hash) % 360;
}

function WishlistCard({ product, onRemove, onMoveToCart }) {
  const hue = hueFromId(product.id);
  const initials = getInitials(product.name);

  const formattedPrice =
    product.price != null
      ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price)
      : '—';

  return (
    <article
      style={{
        backgroundColor: '#0d0d0d',
        border: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Remove button */}
      <button
        onClick={() => onRemove(product.id)}
        aria-label={`Remove ${product.name} from wishlist`}
        style={{
          position: 'absolute',
          top: '0.75rem',
          right: '0.75rem',
          zIndex: 2,
          background: 'rgba(5,5,5,0.7)',
          border: '1px solid rgba(255,255,255,0.15)',
          color: 'rgba(255,255,255,0.6)',
          width: '2rem',
          height: '2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          fontSize: '1.1rem',
          lineHeight: 1,
          transition: 'color 0.2s, border-color 0.2s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.color = '#fff';
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
        }}
      >
        ×
      </button>

      {/* Product placeholder image */}
      <div
        style={{
          width: '100%',
          aspectRatio: '4 / 5',
          background: `hsl(${hue}, 18%, 14%)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          flexShrink: 0,
        }}
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <span
            style={{
              fontFamily: 'serif',
              fontSize: 'clamp(2rem, 6vw, 3.5rem)',
              letterSpacing: '0.08em',
              color: `hsl(${hue}, 40%, 55%)`,
              userSelect: 'none',
            }}
          >
            {initials}
          </span>
        )}
      </div>

      {/* Card body */}
      <div
        style={{
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          flex: 1,
        }}
      >
        {product.category && (
          <p
            style={{
              margin: 0,
              fontSize: '0.65rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.35)',
            }}
          >
            {product.category}
          </p>
        )}

        <h3
          style={{
            margin: 0,
            fontSize: '0.9rem',
            fontWeight: 400,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#fff',
            lineHeight: 1.4,
          }}
        >
          {product.name}
        </h3>

        <p
          style={{
            margin: '0.25rem 0 0',
            fontSize: '0.85rem',
            letterSpacing: '0.06em',
            color: 'rgba(255,255,255,0.55)',
          }}
        >
          {formattedPrice}
        </p>

        <button
          onClick={() => onMoveToCart(product)}
          style={{
            marginTop: 'auto',
            paddingTop: '0.75rem',
            paddingBottom: '0.75rem',
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.25)',
            color: 'rgba(255,255,255,0.8)',
            fontSize: '0.7rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'background 0.25s, color 0.25s, border-color 0.25s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#fff';
            e.currentTarget.style.color = '#050505';
            e.currentTarget.style.borderColor = '#fff';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = 'rgba(255,255,255,0.8)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)';
          }}
        >
          Move to Cart
        </button>
      </div>
    </article>
  );
}

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const navigate = useNavigate();
  const pageRef = useRef(null);
  const gridRef = useRef(null);

  // Fade-in on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        pageRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }
      );

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            stagger: 0.08,
            delay: 0.15,
          }
        );
      }
    });

    return () => ctx.revert();
  }, [items.length]);

  function handleMoveToCart(product) {
    removeFromWishlist(product.id);
    // Consumers can wire addToCart here; for now navigate to the product or cart
    navigate('/cart');
  }

  return (
    <main
      ref={pageRef}
      style={{
        minHeight: '100vh',
        backgroundColor: '#050505',
        color: '#fff',
        padding: 'clamp(2rem, 6vw, 5rem) clamp(1.25rem, 5vw, 4rem)',
      }}
    >
      {/* Header */}
      <header style={{ marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.5rem' }}>
        <p
          style={{
            margin: '0 0 0.5rem',
            fontSize: '0.65rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.3)',
          }}
        >
          Noir
        </p>
        <h1
          style={{
            margin: 0,
            fontSize: 'clamp(1.6rem, 4vw, 2.8rem)',
            fontWeight: 300,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
          }}
        >
          Wishlist
          {items.length > 0 && (
            <span
              style={{
                marginLeft: '1rem',
                fontSize: '0.75rem',
                letterSpacing: '0.14em',
                color: 'rgba(255,255,255,0.35)',
                fontWeight: 400,
                verticalAlign: 'middle',
              }}
            >
              ({items.length} {items.length === 1 ? 'item' : 'items'})
            </span>
          )}
        </h1>
      </header>

      {items.length === 0 ? (
        // Empty state
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '40vh',
            gap: '1.5rem',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '4rem',
              height: '4rem',
              border: '1px solid rgba(255,255,255,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.6rem',
              color: 'rgba(255,255,255,0.2)',
            }}
          >
            ♡
          </div>
          <p
            style={{
              margin: 0,
              fontSize: '0.8rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.4)',
            }}
          >
            Your wishlist is empty
          </p>
          <Link
            to="/shop"
            style={{
              display: 'inline-block',
              padding: '0.75rem 2.5rem',
              border: '1px solid rgba(255,255,255,0.25)',
              color: 'rgba(255,255,255,0.75)',
              textDecoration: 'none',
              fontSize: '0.65rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              transition: 'background 0.25s, color 0.25s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#fff';
              e.currentTarget.style.color = '#050505';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'rgba(255,255,255,0.75)';
            }}
          >
            Explore the Collection
          </Link>
        </div>
      ) : (
        // Products grid
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))',
            gap: '1.5rem',
          }}
        >
          {items.map(product => (
            <WishlistCard
              key={product.id}
              product={product}
              onRemove={removeFromWishlist}
              onMoveToCart={handleMoveToCart}
            />
          ))}
        </div>
      )}
    </main>
  );
}
