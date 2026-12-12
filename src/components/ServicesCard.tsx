import { Link } from "react-router";

type Prop = {
  img: string;
  label: string;
  caption: string;
  price: string;
  href: string;
  btnLabel: string;
};

function ServicesCard({ img, label, caption, price, href, btnLabel }: Prop) {
  return (
    <div className="border flex flex-col card">
      <div className="w-full aspect-[4/3] overflow-hidden">
        <img
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-300"
          src={img}
          loading="lazy"
          alt="Person cutting hair"
        />
      </div>
      <div className="px-4 py-2 pb-4 flex-1 flex flex-col">
        <span className="font-medium">{label}</span>
        <p className="text-muted mb-4">{caption}</p>
        <div className="mt-auto flex flex-col items-start gap-4">
          <h3 className="font-bold text-subheading">{price}</h3>
          {href.startsWith("/") ? (
            <Link to={href} className="w-full btn-outline">
              {btnLabel}
            </Link>
          ) : (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full btn-outline"
            >
              {btnLabel}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ServicesCard;
