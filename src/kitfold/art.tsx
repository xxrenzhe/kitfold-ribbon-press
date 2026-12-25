// The ribbon: four stripes that turn together. Nested boxes, each border is one stripe, so the turns stay round and without gaps
// at any size. The skin decides where each piece lies and when it shows; the colors come from the names in theme.css.
const Stripes = ({ className }: { className: string }) => <span className={`kf-x-ribbon ${className}`}><i><i><i><i /></i></i></i></span>;

/** Down the left side, behind the window, and out at the right. */
export const HeroRibbon = () => <><Stripes className="kf-x-ribbon-in" /><Stripes className="kf-x-ribbon-out" /></>;
/** Where the ribbon opens into the plum closing: the round inner corner, and the three light stripes that go on around it. */
export const BandRibbon = () => <><span className="kf-x-fillet" /><span className="kf-x-hug"><i><i><i /></i></i></span></>;
