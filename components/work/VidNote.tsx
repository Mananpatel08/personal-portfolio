import s from "./vidnote.module.css";

export default function VidNote({ className = "" }: { className?: string }) {
  return (
    <figure className={`${s.cover} ${className}`} role="img" aria-label="VidNote upload screen with a sample Python lecture ready to generate notes">
      <div className={s.panel}>
        <div className={s.header}>
          <div>
            <strong>VidNote</strong>
            <p>video → transcript → notes → pdf</p>
          </div>
          <div className={s.tabs}><b>upload</b><span>results</span><span>history</span></div>
        </div>
        <div className={s.label}>New upload</div>
        <div className={s.drop}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 11 2 7l17-5 1 4zM7 5.5 10 9m3-5 3 3"/>
          </svg>
          <strong>Drop your lecture video</strong>
          <p>drag &amp; drop or <span>click to browse</span> · mp4, mov, avi, mkv</p>
        </div>
        <div className={s.file}>
          <i aria-hidden="true" />
          <div>Python Basics — Functions.mp4<small>24.8 MB</small></div>
          <span>remove</span>
        </div>
        <div className={s.generate}>Generate Notes →</div>
      </div>
    </figure>
  );
}
