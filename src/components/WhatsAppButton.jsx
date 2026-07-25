const message = encodeURIComponent(
  "Hi Blivantra Global, I'd like to enquire about your dehydrated food products."
)

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/919082312470?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Blivantra Global on WhatsApp"
      style={{
        position: 'fixed',
        right: 24,
        bottom: 24,
        zIndex: 60,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        background: '#25D366',
        color: '#fff',
        padding: '13px 18px',
        borderRadius: 30,
        fontFamily: 'var(--font-body)',
        fontSize: 13.5,
        fontWeight: 500,
        boxShadow: '0 6px 18px rgba(0,0,0,0.18)',
        textDecoration: 'none',
      }}
    >
      <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          fill="#fff"
          d="M16.02 3C9.4 3 4 8.38 4 15c0 2.36.66 4.56 1.8 6.43L4 29l7.76-1.75A11.9 11.9 0 0 0 16.02 27C22.65 27 28 21.62 28 15S22.65 3 16.02 3Zm0 21.6a9.5 9.5 0 0 1-4.84-1.33l-.35-.2-4.6 1.04 1.02-4.48-.23-.37A9.5 9.5 0 1 1 16.02 24.6Z"
        />
        <path
          fill="#fff"
          d="M12.4 9.9c-.24-.53-.5-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.71 0 1.6 1.17 3.14 1.33 3.36.16.22 2.27 3.63 5.6 4.94 2.78 1.1 3.34.88 3.94.83.6-.06 1.94-.79 2.21-1.55.27-.76.27-1.42.19-1.55-.08-.14-.3-.22-.62-.38-.32-.16-1.94-.96-2.24-1.07-.3-.11-.52-.16-.73.16-.22.32-.85 1.07-1.04 1.29-.19.22-.38.24-.7.08-.32-.16-1.34-.5-2.56-1.6-.95-.84-1.59-1.89-1.78-2.21-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.57-.08-.16-.7-1.77-1-2.42Z"
        />
      </svg>
      Chat on WhatsApp
    </a>
  )
}
