import '../MapSection.css'
import pretoriaMap from '../assets/images/pretoria-central-static.png'

function MapSection() {
  return (
    <section className="map-section" id="service-area" aria-labelledby="service-area-title">
      <div className="service-area-inner">
        <div className="service-area-heading">
          <div>
            <p className="service-area-eyebrow">Our service area</p>
            <h2 id="service-area-title">Pretoria Central, Gauteng</h2>
          </div>
          <a
            className="service-area-link"
            href="https://www.openstreetmap.org/?mlat=-25.75184&mlon=28.18997#map=14/-25.75184/28.18997"
            target="_blank"
            rel="noreferrer"
          >
            Open directions <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="service-area-map-frame">
          <img
            className="service-area-map"
            src={pretoriaMap}
            alt="Static OpenStreetMap view of Pretoria and surrounding suburbs"
          />
          <span className="service-area-pin" aria-hidden="true"><i /></span>
          <span className="service-area-label">Pretoria Central</span>
          <small className="service-area-attribution">
            Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>
            {' · '}
            <a href="https://commons.wikimedia.org/wiki/File:OpenStreetMap_Central_Pretoria.png" target="_blank" rel="noreferrer">CC BY-SA 2.0</a>
          </small>
        </div>
      </div>
    </section>
  )
}

export default MapSection
