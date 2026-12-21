import s from "./timely.module.css";

const workload = [
  ["Completed", 72, "#559e61"],
  ["Working on", 15, "#ee9f23"],
  ["Testing", 7, "#3971ed"],
  ["Backlog", 6, "#c7cbd0"],
] as const;

export default function TimelyCover({ className = "" }: { className?: string }) {
  return (
    <figure role="img" className={`${s.cover} ${className}`} aria-label="Timely concept showing project workload, sales and a team conversation with fictional data">
      <div className={s.projects}>
        <div className={s.bar}><b>Timely</b>　 /　 Projects <span>Search</span></div>
        <div className={s.tabs}>Your work　 <b>Summary</b>　 Assigned　 Created　 Activity</div>
        <div className={s.content}>
          <div className={s.metrics}>
            <div>Tickets created<strong>100</strong></div>
            <div>Tickets pending<strong>21</strong></div>
            <div>Tickets testing<strong>7</strong></div>
            <div>Tickets completed<strong>72</strong></div>
          </div>
          <h3>Workload</h3>
          <div className={s.chart}>
            <div className={s.ring} />
            <div>
              {workload.map(([name, count, color]) => (
                <div key={name}><i style={{ background: color }} />{name}<b>{count}</b></div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={s.sales}>
        <h3>Sales <small>April overview</small></h3>
        <div className={s.metrics}>
          <div>Total revenue<strong>₹8,64,000</strong></div>
          <div>Leads won<strong>36</strong></div>
          <div>Won rate<strong>25%</strong></div>
        </div>
        <div className={s.invoice}><b>Upcoming follow-ups</b><small>Today</small></div>
        <div className={s.invoice}><i>F</i>Fernlight Studio <small>Proposal review　 3:15 PM</small></div>
      </div>
      <div className={s.chat}>
        <h3>Chat <small>Messages　 Files　 Images</small></h3>
        <div><i>LC</i> Lina Cole</div>
        <p>Is the Fernlight proposal ready?</p>
        <p>Yes, I added the timeline.</p>
        <p>Great, I’ll send it before the call.</p>
        <footer>Type a message… <b>↑</b></footer>
      </div>
    </figure>
  );
}
