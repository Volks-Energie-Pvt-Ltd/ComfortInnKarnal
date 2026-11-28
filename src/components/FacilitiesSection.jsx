import { FACILITIES_DATA } from '../data/hotelData';

export default function FacilitiesSection({
  subtitle = 'Our Services',
  title = 'Comfort Inn Karnal Hotel Facilities',
  items = FACILITIES_DATA,
  colClass = 'col-md-6',
}) {
  return (
    <section className="facilties section-padding" id="dining-bottom">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="section-subtitle">{subtitle}</div>
            <h2>{title}</h2>
          </div>
        </div>
        <div className="row">
          {items.map((item, idx) => (
            <div className={colClass} key={idx}>
              <div className="single-facility animate-box" data-animate-effect="fadeInUp">
                {item.iconClass ? (
                  <span className={item.iconClass}></span>
                ) : (
                  <img
                    src={`/${item.imageSrc.replace(/^\//, '')}`}
                    alt="Comfort Inn Karnal"
                    className="gurad-svg"
                  />
                )}
                <h5>{item.title}</h5>
                <p>{item.description}</p>
                <div className="facility-shape">
                  {item.iconClass ? (
                    <span className={item.iconClass}></span>
                  ) : (
                    <img
                      src={`/${item.imageSrc.replace(/^\//, '')}`}
                      alt={item.shapeAlt || 'Good Hotels in Karnal'}
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
