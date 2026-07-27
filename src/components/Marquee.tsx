export default function Marquee() {
  const item = (
    <span>
      Web Development <b>·</b> Cybersecurity <b>·</b> Artificial Intelligence <b>·</b> Baguio City, PH <b>·</b>
    </span>
  );
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {item}{item}{item}{item}
      </div>
    </div>
  );
}
