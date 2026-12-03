import ResponsiveImage from "./ResponsiveImage";
import { useMotionPreferences, reveal, ease } from "../lib/motion.js";
import { motion as Motion } from "framer-motion";
import { useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from "react-icons/fi";
import img1 from "../assets/1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg";
import img4 from "../assets/4.jpg";
import img5 from "../assets/5.jpg";
import img6 from "../assets/6.jpg";
import img7 from "../assets/7.jpg";
import img8 from "../assets/8.jpg";

const images = [
  {src:img1,title:"Custom printed tote bag"},
  {src:img2,title:"KJO portfolio sample 02"},
  {src:img3,title:"KJO portfolio sample 03"},
  {src:img4,title:"Printed polo shirt"},
  {src:img5,title:"KJO portfolio sample 05"},
  {src:img6,title:"KJO portfolio sample 06"},
  {src:img7,title:"KJO portfolio sample 07"},
  {src:img8,title:"KJO portfolio sample 08"},
];
export default function Portfolio() {
  const { reduced } = useMotionPreferences();
  const [selected,setSelected] = useState(0);
  const [hasOpened,setHasOpened] = useState(false);
  const dialog = useRef(null);
  const opener = useRef(null);
  function open(index,event) { opener.current=event.currentTarget;setSelected(index);setHasOpened(true);dialog.current?.showModal(); }
  function move(direction) {setSelected(index => (index+direction+images.length)%images.length);}
  return (
    <section id="portfolio" className="section work-section">
      <div className="wrap">
        <Motion.div className="section-heading motion-reveal" {...reveal(reduced)}><div><p className="eyebrow"><span className="section-index">02</span> SELECTED WORK</p><h2>Made to be seen.</h2></div><p>Explore KJO's existing portfolio of print and promotional work. Select an image to take a closer look.</p></Motion.div>
        <div className="work-grid">
          {images.map((item,index) => <Motion.button {...reveal(reduced, Math.min(index%4,3)*.065, 18)} type="button" key={item.src} className="work-item motion-reveal" onClick={event => open(index,event)} aria-label={"View " + item.title}>
            <div className="work-image"><ResponsiveImage src={item.src} widths={[320,640,960]} sizes="(max-width:480px) 46vw, (max-width:1080px) 30vw, 23vw" alt={item.title} loading="lazy" decoding="async"/><span className="work-expand"><FiMaximize2 aria-hidden="true"/></span></div>
            <div className="work-caption"><span>{item.title}</span><span>{String(index+1).padStart(2,"0")}</span></div>
          </Motion.button>)}
        </div>
        <dialog ref={dialog} className="gallery-dialog" aria-labelledby="gallery-title" onClose={() => opener.current?.focus({preventScroll:true})} onClick={event => {if(event.target===event.currentTarget)dialog.current?.close();}} onKeyDown={event => {if(event.key==="ArrowLeft"||event.key==="ArrowRight"){event.preventDefault();move(event.key==="ArrowLeft"?-1:1);}}}>
          <div className="gallery-dialog-inner">
            <div className="gallery-toolbar"><h3 id="gallery-title">{images[selected].title}</h3><button className="icon-button" type="button" aria-label="Close viewer" onClick={() => dialog.current?.close()}><FiX/></button></div>
            {hasOpened && <ResponsiveImage as={Motion.img} key={images[selected].src} widths={[640,960,1280]} sizes="(max-width:850px) 90vw, 820px" decoding="async" className="gallery-full" src={images[selected].src} alt={images[selected].title} initial={reduced ? false : { opacity: .45 }} animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : .24, ease }}/>}
            <div className="gallery-toolbar"><button className="icon-button" type="button" aria-label="Previous image" onClick={() => move(-1)}><FiArrowLeft/></button><span aria-live="polite">{selected+1} / {images.length}</span><button className="icon-button" type="button" aria-label="Next image" onClick={() => move(1)}><FiArrowRight/></button></div>
          </div>
        </dialog>
      </div>
    </section>
  );
}
