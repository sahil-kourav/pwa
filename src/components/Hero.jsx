function Hero() {
  return (
    <section className="bg-white/70 rounded-2xl p-6 sm:p-10 shadow-xl backdrop-blur-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-indigo-900 leading-tight">
            Build delightful experiences with a <span className="text-pink-500">cartoon</span> touch
          </h2>
          <p className="mt-3 text-indigo-700">A responsive, modern web app UI that feels friendly and fun — perfect for PWAs and creative apps.</p>

          <div className="mt-6 flex gap-3">
            <button className="px-5 py-3 bg-pink-500 text-white rounded-lg font-semibold shadow hover:translate-y-" style={{transform: 'translateZ(0)'}}>
              Explore
            </button>
            <button className="px-5 py-3 border border-indigo-200 rounded-lg text-indigo-800 font-medium">Docs</button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 max-w-xs">
            <Stat label="Speed" value="95%" />
            <Stat label="UX" value="100%" />
            <Stat label="PWA" value="Ready" />
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <BlobIllustration />
        </div>
      </div>
    </section>
  );
}