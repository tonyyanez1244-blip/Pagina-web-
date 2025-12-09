function FloatingEmojis() {
  try {
    const emojis = [
      { icon: 'coffee', top: '10%', left: '5%', delay: '0s', duration: '4s' },
      { icon: 'dog', top: '20%', right: '8%', delay: '1s', duration: '5s' },
      { icon: 'coffee', top: '40%', left: '10%', delay: '2s', duration: '6s' },
      { icon: 'cat', top: '60%', right: '5%', delay: '0.5s', duration: '5.5s' },
      { icon: 'coffee', top: '75%', left: '7%', delay: '1.5s', duration: '4.5s' },
      { icon: 'dog', top: '85%', right: '10%', delay: '2.5s', duration: '5s' }
    ];

    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" data-name="floating-emojis" data-file="components/FloatingEmojis.js">
        {emojis.map((emoji, index) => {
          const positionStyle = {
            top: emoji.top,
            ...(emoji.left ? { left: emoji.left } : { right: emoji.right }),
            animationDelay: emoji.delay,
            animationDuration: emoji.duration
          };
          
          return (
            <div
              key={index}
              className="absolute animate-float opacity-20"
              style={positionStyle}
            >
              <div className={`icon-${emoji.icon} text-5xl text-[var(--primary-color)]`}></div>
            </div>
          );
        })}
      </div>
    );
  } catch (error) {
    console.error('FloatingEmojis component error:', error);
    return null;
  }
}