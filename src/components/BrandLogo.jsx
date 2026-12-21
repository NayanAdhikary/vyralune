export default function BrandLogo({ size = 'md' }) {
  const iconSize = size === 'sm' ? 24 : 28;

  return (
    <span className={`brand-lockup brand-lockup--${size}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="brand-mark"
        aria-hidden="true"
      >
        {/* Sharp geometric V */}
        <path
          d="M5.5 7.5L18 30.5L30.5 7.5H25.2L18 21.2L10.8 7.5H5.5Z"
          fill="currentColor"
        />
        {/* Sleek crescent moon ("lune") cutting across */}
        <path
          d="M23.8 5.2C18.4 6.1 14.5 10.9 14.9 16.5C15.3 22 19.9 26.2 25.4 26.2C27.5 26.2 29.4 25.6 31 24.5C28.8 27.6 25.2 29.5 21.1 29.3C14.8 29 9.9 23.7 10.2 17.4C10.5 11.4 15.3 6.5 21.3 5.4C22.2 5.2 23 5.2 23.8 5.2Z"
          fill="currentColor"
        />
      </svg>
      <span className="brand-wordmark">VYRALUNE</span>
    </span>
  );
}
