import Link from 'next/link';
import { HOME_SERVICES_DATA } from '../data/hotelData';

export default function ServicesSection({
  items = HOME_SERVICES_DATA,
  sectionClassName = 'services section-padding',
}) {
  return (
    <section className={sectionClassName}>
      <div className="container">
        {items.map((item, idx) => {
          const isLeft = item.imagePosition !== 'right';
          return isLeft ? (
            <div className="row" key={idx}>
              <div className="col-md-6 p-0 animate-box" data-animate-effect="fadeInLeft">
                <div className="img left">
                  <Link href={item.ctaHref || '#'}>
                    <img src={`/${item.image.replace(/^\//, '')}`} alt="Comfort Inn Karnal" />
                  </Link>
                </div>
              </div>
              <div
                className="col-md-6 p-0 bg-cream valign animate-box"
                data-animate-effect="fadeInRight"
              >
                <div className="content">
                  <div className="cont text-left">
                    {item.eyebrow && (
                      <div className="info">
                        <h6>{item.eyebrow}</h6>
                      </div>
                    )}
                    <h4>{item.title}</h4>
                    {item.inlineLinkText ? (
                      <p>
                        {item.descriptionPrefix}
                        <Link href={item.inlineLinkHref}>{item.inlineLinkText}</Link>
                        {item.descriptionSuffix}
                      </p>
                    ) : (
                      <p>{item.description}</p>
                    )}
                    <div className="butn-dark">
                      {' '}
                      <Link href={item.ctaHref || '#'}>
                        <span>{item.ctaText}</span>
                      </Link>{' '}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="row" key={idx}>
              <div
                className="col-md-6 bg-cream p-0 order2 valign animate-box"
                data-animate-effect="fadeInLeft"
              >
                <div className="content">
                  <div className="cont text-left">
                    {item.eyebrow && (
                      <div className="info">
                        <h6>{item.eyebrow}</h6>
                      </div>
                    )}
                    <h4>{item.title}</h4>
                    {item.inlineLinkText ? (
                      <p>
                        {item.descriptionPrefix}
                        <Link href={item.inlineLinkHref}>{item.inlineLinkText}</Link>
                        {item.descriptionSuffix}
                      </p>
                    ) : (
                      <p>{item.description}</p>
                    )}
                    <div className="butn-dark">
                      {' '}
                      <Link href={item.ctaHref || '#'}>
                        <span>{item.ctaText}</span>
                      </Link>{' '}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6 p-0 order1 animate-box" data-animate-effect="fadeInRight">
                <div className="img">
                  <Link href={item.ctaHref || '#'}>
                    <img src={`/${item.image.replace(/^\//, '')}`} alt="Comfort Inn Karnal" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
