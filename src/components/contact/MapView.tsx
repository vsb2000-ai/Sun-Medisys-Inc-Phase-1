const MapView = () => {
  const address = "17, Pocket-10, Sector-21, Rohini, New Delhi, India";
  const encodedAddress = encodeURIComponent(address);

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-heading mb-4">
            Find Us on the Map
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Visit our office in Rohini, New Delhi. We're always happy to welcome
            partners and clients.
          </p>
        </div>

        <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-lg border border-border/50">
          <iframe
            title="Sun Medisys Location"
            src={`https://www.google.com/maps?q=${encodedAddress}&z=6&output=embed`}
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </div>

        <div className="text-center mt-6">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline font-medium text-sm"
          >
            Open in Google Maps →
          </a>
        </div>
      </div>
    </section>
  );
};

export default MapView;
