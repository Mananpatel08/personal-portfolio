import s from "./inkture.module.css";

export default function Inkture({ className = "" }: { className?: string }) {
  return (
    <figure className={`${s.cover} ${className}`} role="img" aria-label="InkTure concept showing a macaw mural on the website and a custom print preview on a phone">
      <div className={s.laptop}>
        <div className={s.browser}>InkTure</div>
        <div className={s.screen}>
          <div className={s.nav}>
            <strong>INKTURE</strong>
            <div className={s.links}>
              <span>Home</span>
              <span>Shop Us</span>
              <span>Partners</span>
              <span>Our Services</span>
              <span>Inkture App</span>
            </div>
            <b>Sign in</b>
          </div>
          <div className={s.pitch}>
            Your <span>printer,</span><br />
            <mark>your</mark> success!
            <b>Become a Partner</b>
          </div>
        </div>
      </div>
      <div className={s.phone}>
        <div className={s.title}>‹　 Print preview</div>
        <div className={s.wall}><div /></div>
        <small>Wall dimensions</small>
        <div className={s.size}>240 cm　×　135 cm</div>
        <b>Continue →</b>
      </div>
    </figure>
  );
}
