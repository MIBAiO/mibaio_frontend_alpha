import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import LoadingSignal from "../components/LoadingSignal";
import { products } from "./products";

const room = "/images/room-demo/room.webp";
const smallRoom = "/images/room-demo/room-small.webp";
const appScreen = "/images/room-demo/mibaio-app.webp";
const scrollStoryMedia = "(min-width: 860px) and (min-height: 340px) and (orientation: landscape)";

function RoomDemo() {
  const { hash } = useLocation();
  const steps = useRef([]);
  const [selected, setSelected] = useState(0);
  const [demo, setDemo] = useState(null);
  const [roomLoading, setRoomLoading] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() => (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ));
  const [wide, setWide] = useState(() => window.matchMedia(scrollStoryMedia).matches);
  const product = products[selected];
  const hasDemo = demo?.id === product.id;
  const active = hasDemo && demo.on;
  const scrollStory = wide && !reducedMotion;

  useEffect(() => {
    const wideScreen = window.matchMedia(scrollStoryMedia);
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateWidth = ({ matches }) => setWide(matches);
    const updateMotion = ({ matches }) => setReducedMotion(matches);
    wideScreen.addEventListener("change", updateWidth);
    motionPreference.addEventListener("change", updateMotion);
    return () => {
      wideScreen.removeEventListener("change", updateWidth);
      motionPreference.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (!scrollStory) return;
    const panels = steps.current.filter(Boolean);
    let frame = 0;
    let currentIndex = -1;

    function updateScenes() {
      frame = 0;
      const midpoint = window.innerHeight * .48;
      const distances = panels.map((panel) => {
        const { top, height } = panel.getBoundingClientRect();
        return midpoint - (top + height / 2);
      });
      let closest = 0;
      distances.forEach((distance, index) => {
        const drift = Math.max(-28, Math.min(28, distance * .17));
        panels[index].style.setProperty("--scene-drift", `${drift}px`);
        if (Math.abs(distance) < Math.abs(distances[closest])) closest = index;
      });
      if (closest !== currentIndex) {
        currentIndex = closest;
        setSelected(closest);
      }
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(updateScenes);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      panels.forEach((panel) => panel.style.removeProperty("--scene-drift"));
    };
  }, [scrollStory]);

  useEffect(() => {
    const index = products.findIndex((item) => hash === `#scene-${item.id}`);
    if (index >= 0) setSelected(index);
  }, [hash]);

  function chooseScene(index) {
    setSelected(index);
    if (scrollStory) steps.current[index]?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function changeMotion(event) {
    setReducedMotion(event.target.checked);
    if (wide) requestAnimationFrame(() => document.getElementById("room-demo")?.scrollIntoView());
  }

  return (
    <section
      className="showcase-container showcase-demo"
      id="room-demo"
      aria-label="Interactive room"
      data-scroll-story={scrollStory}
      data-reduced-motion={reducedMotion}
    >
      <div className="showcase-stage">
        <div className="showcase-room" data-loading={roomLoading}>
          <div className="showcase-room-media" aria-busy={roomLoading}>
            {roomLoading && <LoadingSignal inline />}
            <img
              className="showcase-room-photo"
              src={room}
              srcSet={`${smallRoom} 768w, ${room} 1280w`}
              sizes="(min-width: 1220px) 825px, (min-width: 860px) 67vw, 94vw"
              width="1280"
              height="853"
              fetchpriority="high"
              alt={active ? "" : "A living room with a ceiling fan, switchboard, air conditioner and floor lamp"}
              onLoad={() => setRoomLoading(false)}
              onError={() => setRoomLoading(false)}
            />
            {hasDemo && (
              <img
                key={product.id}
                className="showcase-room-photo showcase-room-state"
                src={product.roomPhoto}
                width="1280"
                height="853"
                alt={active ? product.roomAlt : ""}
                data-active={active}
                onLoad={(event) => { event.currentTarget.dataset.ready = "true"; }}
              />
            )}
          </div>
          <div className="showcase-room-caption"><span aria-hidden="true" /> Interactive room</div>
          {products.map((item, index) => (
            <button
              key={item.id}
              className="showcase-hotspot"
              type="button"
              style={{ left: item.marker.x, top: item.marker.y }}
              aria-label={`Select ${item.name}`}
              aria-pressed={selected === index}
              onClick={() => chooseScene(index)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
          {selected === 0 && !active && (
            <div className="showcase-kit-peek">
              <img src={product.photo} alt="" width="24" height="42" />
              <div><strong>Xtension 4C</strong><small>Behind the switchboard</small></div>
            </div>
          )}
          {hasDemo && product.id !== "light" && (
            <div className="showcase-phone" key={product.id} data-active={active} aria-hidden={!active}>
              <img
                src={appScreen}
                alt="Existing MIBAiO app room controls"
                width="270"
                height="584"
                onLoad={(event) => { event.currentTarget.parentElement.dataset.ready = "true"; }}
              />
            </div>
          )}
          <div className="showcase-room-status" role="status" data-active={active}>
            <span aria-hidden="true" />{active ? product.on : product.off}
          </div>
        </div>
        <div className="showcase-stage-controls">
          <div className="showcase-scene-menu" role="group" aria-label="Choose a scene">
            {products.map((item, index) => (
              <button
                type="button"
                key={item.id}
                aria-pressed={selected === index}
                aria-controls={`scene-${item.id}`}
                onClick={() => chooseScene(index)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <label className="showcase-motion-toggle">
            <input type="checkbox" checked={reducedMotion} onChange={changeMotion} />
            Reduce motion
          </label>
        </div>
      </div>
      <div className="showcase-steps">
        {products.map((item, index) => (
          <article
            className="showcase-step"
            id={`scene-${item.id}`}
            key={item.id}
            ref={(step) => { steps.current[index] = step; }}
            data-selected={selected === index}
          >
            <div className="showcase-step-copy">
              <p className="showcase-category">{item.name}</p>
              <h2>{item.headline}</h2>
              <p className="showcase-step-description">{item.intro}</p>
              <div className="showcase-step-actions">
                <button
                  className="showcase-button"
                  type="button"
                  data-active={demo?.id === item.id && demo.on}
                  onClick={() => {
                    setSelected(index);
                    setDemo((current) => ({ id: item.id, on: current?.id !== item.id || !current.on }));
                  }}
                >
                  {demo?.id === item.id && demo.on ? item.reset : "Try it"} <span aria-hidden="true">{demo?.id === item.id && demo.on ? "↺" : "→"}</span>
                </button>
                <Link className="showcase-text-link" to={item.path}>View product <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="showcase-container showcase-intro">
        <h1>Same room. <span>Smarter home.</span></h1>
        <div>
          <p>Make the devices you already own smart. Three small kits upgrade your switches, remote-controlled appliances, and lights.</p>
          <Link className="showcase-demo-link" to="/#room-demo">Explore the room <span aria-hidden="true">↓</span></Link>
        </div>
      </section>
      <RoomDemo />
      <section className="showcase-finder" id="products">
        <div className="showcase-container">
          <h2>What do you want to make smart?</h2>
          <div className="showcase-product-grid">
            {products.map((item) => (
              <Link className="showcase-product-card" key={item.id} to={item.path}>
                <div className={`showcase-card-photo showcase-product-image--${item.id}`}>
                  <img src={item.photo} alt="" loading="lazy" />
                </div>
                <div className="showcase-card-copy">
                  <div>
                    <h3>{item.category}</h3>
                    <p>{item.name}</p>
                  </div>
                  <span className="showcase-card-arrow" aria-hidden="true">↗</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
