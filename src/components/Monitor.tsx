import Image from "next/image";

/** A real capture of the live demo, shown whole inside a desktop monitor. */
export default function Monitor({ src, alt, host, sizes }: { src: string; alt: string; host?: string; sizes: string }) {
  return (
    <div className="pc">
      <div className="pc-body">
        <div className="pc-screen">
          <Image src={src} alt={alt} fill sizes={sizes} />
        </div>
        {host && <span className="pc-host">{host}</span>}
      </div>
      <i className="pc-neck" aria-hidden="true" />
      <i className="pc-foot" aria-hidden="true" />
    </div>
  );
}
