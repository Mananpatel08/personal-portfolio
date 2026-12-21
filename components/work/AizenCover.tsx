import s from "./aizen.module.css";

export default function AizenCover({ className = "" }: { className?: string }) {
  return (
    <figure className={`${s.light} ${className}`} role="img" aria-label="Aizen answering a question about WebSockets">
      <div>
        <header><i /> Aizen</header>
        <p>Why use WebSockets for chat?</p>
        <div>One connection stays open, so either side can send a message as soon as it’s ready.</div>
      </div>
    </figure>
  );
}
