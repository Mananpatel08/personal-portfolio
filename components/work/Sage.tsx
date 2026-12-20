import s from "./sage.module.css";

const orders = [
  ["SG-814", "Hi Vis Polo Shirt", "Pending"],
  ["SG-813", "Work Trousers", "Packed"],
  ["SG-812", "Hi Vis Pullover", "Shipped"],
];

export default function Sage({ className = "" }: { className?: string }) {
  return (
    <figure className={`${s.cover} ${className}`} role="img" aria-label="Sage hi-vis campaign storefront with three workwear products and an order dashboard with sample data">
      <div className={s.store}>
        <div className={s.nav}>
          <strong>Sage</strong>
          <span>Order free hi vis</span><span>FAQs</span><span>Contact us</span>
          <b>My basket (1)</b>
        </div>
        <div className={s.hero}>
          <h3>Tradies, Sage is your new sponsor.</h3>
          <p>Free hi vis for Sage Sole Trader customers. Delivery included.</p>
          <b>Order free hi vis</b>
        </div>
        <div className={s.products}>
          {["Work Trousers", "Hi Vis Polo Shirt", "Hi Vis Pullover"].map((name, index) => (
            <div key={name}>
              <div className={s.photo} style={{ backgroundPosition: index * 50 + "% center" }} />
              {name}
              <b>Add to basket</b>
            </div>
          ))}
        </div>
      </div>
      <div className={s.admin}>
        <div className={s.nav}><strong>Sage</strong>Dashboard　 Products　 Orders</div>
        <div className={s.metrics}>
          <div>Total users<strong>684</strong></div>
          <div>Total orders<strong>517</strong></div>
          <div>Pending<strong>28</strong></div>
        </div>
        <div className={s.list}>
          <h3>Recent orders</h3>
          {orders.map(([id, item, status]) => (
            <div key={id}><span>{id}</span>{item}<span>{status}</span></div>
          ))}
        </div>
      </div>
    </figure>
  );
}
