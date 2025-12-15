const ClientLogos = () => {
  const clients = [
    { name: "VR Tech", initials: "VR" },
    { name: "99 Tricks TV", initials: "99" },
    { name: "Nirmaani", initials: "NM" },
    { name: "Second Chance", initials: "SC" },
    { name: "Digital Pro", initials: "DP" },
    { name: "Tech Wave", initials: "TW" },
  ];

  return (
    <section className="py-16 border-y border-border/30 bg-surface/30">
      
      <div className="container mx-auto px-4">
        
        <p
  className="
    text-center mb-10 font-semibold tracking-wide
    text-transparent bg-clip-text 
    bg-gradient-to-r from-primary to-accent
    text-2xl md:text-3xl
  "
>
  Proud Collaborations
</p>
        
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-6 py-3 rounded-lg bg-surface hover:bg-surface-light transition-colors duration-300 border border-border/30 hover:border-primary/30 group"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                <span className="font-heading font-bold text-sm gradient-text">{client.initials}</span>
              </div>
              <span className="text-muted-foreground group-hover:text-foreground transition-colors font-medium">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
