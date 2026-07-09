export default function ProductImage({ product, className = '', imgClassName = 'object-contain p-8', children }) {
  const { accentHue, badgeColor, badge, imageSrc, name, id } = product

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${className}`}
      style={{
        background: `radial-gradient(ellipse 80% 70% at 50% 50%, rgba(${accentHue},0.06) 0%, rgba(5,5,5,1) 100%)`,
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Spinning hexagon placeholder */}
      <div className="relative flex items-center justify-center w-32 h-40">
        <svg className="absolute ring-spin" width="140" height="140" viewBox="0 0 200 200">
          <polygon
            points="100,4 190,52 190,148 100,196 10,148 10,52"
            fill="none"
            stroke={`rgba(${accentHue},0.15)`}
            strokeWidth="1"
            strokeDasharray="6 4"
          />
        </svg>
        <div
          className="relative flex items-center justify-center w-20 h-28"
          style={{
            background: `linear-gradient(160deg, rgba(${accentHue},0.1) 0%, rgba(0,0,0,0.5) 100%)`,
            border: `1px solid rgba(${accentHue},0.2)`,
          }}
        >
          <span className="text-3xl font-thin" style={{ color: `rgba(${accentHue},0.3)` }}>
            {id.slice(0, 2).toUpperCase()}
          </span>
        </div>
      </div>

      {/* Real image — fades in on load */}
      {imageSrc && (
        <img
          src={imageSrc}
          alt={name}
          className={`absolute inset-0 w-full h-full ${imgClassName}`}
          style={{ opacity: 0, transition: 'opacity 0.8s' }}
          onLoad={e => { e.currentTarget.style.opacity = 1 }}
          onError={e => { e.currentTarget.style.display = 'none' }}
        />
      )}

      {/* Badge */}
      {children}

      {badge && (
        <div
          className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase font-mono"
          style={{
            color: badgeColor,
            border: `1px solid ${badgeColor}33`,
            background: `${badgeColor}11`,
          }}
        >
          <svg width="6" height="6" viewBox="0 0 10 10">
            <polygon
              points="5,0 6.2,3.8 10,3.8 7,6.1 8.1,10 5,7.6 1.9,10 3,6.1 0,3.8 3.8,3.8"
              fill={badgeColor}
            />
          </svg>
          {badge}
        </div>
      )}
    </div>
  )
}
