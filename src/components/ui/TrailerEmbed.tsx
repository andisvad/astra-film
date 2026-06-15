/**
 * TrailerEmbed — embed trailer YouTube / Vimeo sau link fallback.
 * Funcționează ca Server Component (nu necesită JS client-side).
 */

interface TrailerEmbedProps {
  url: string;
  title?: string;
}

/** Extrage ID-ul YouTube din orice format de URL public */
function youtubeId(url: string): string | null {
  const patterns = [
    /youtube\.com\/watch\?v=([^&#?/]+)/,
    /youtube\.com\/embed\/([^&#?/]+)/,
    /youtube\.com\/shorts\/([^&#?/]+)/,
    /youtu\.be\/([^&#?/]+)/,
  ];
  for (const re of patterns) {
    const m = url.match(re);
    if (m) return m[1];
  }
  return null;
}

/** Extrage ID-ul Vimeo */
function vimeoId(url: string): string | null {
  const m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return m ? m[1] : null;
}

function buildEmbedUrl(url: string): string | null {
  const yt = youtubeId(url);
  if (yt) return `https://www.youtube.com/embed/${yt}?rel=0&modestbranding=1`;

  const vm = vimeoId(url);
  if (vm) return `https://player.vimeo.com/video/${vm}?dnt=1`;

  return null;
}

export function TrailerEmbed({ url, title = "Trailer" }: TrailerEmbedProps) {
  const embedUrl = buildEmbedUrl(url);

  if (embedUrl) {
    return (
      <div className="relative w-full aspect-video bg-af-dark overflow-hidden">
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
      </div>
    );
  }

  /* Fallback: URL necunoscut — buton care deschide link-ul */
  return (
    <div className="relative w-full aspect-video bg-af-dark flex items-center justify-center">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-4 group"
      >
        <div className="size-16 rounded-full border-2 border-white flex items-center justify-center group-hover:bg-white/20 transition-colors">
          <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8 ml-1">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <span className="font-body font-semibold text-[14px] text-white/80 group-hover:text-white transition-colors">
          {title}
        </span>
      </a>
    </div>
  );
}
