import atmSign from "/atm_sign.png";
import graffiti from "/graffiti.png";

export const Header = () => {
  return (
    <header className="w-full bg-main rounded-3xl p-4 ">
      <div className="w-full  relative">
        <picture className="w-full max-w-80 relative z-10">
          <img src={atmSign} className="w-full" alt="atm-banner" />
        </picture>
        <picture className="w-full absolute top-10 right-0 z-20 max-w-80">
          <img src={graffiti} className="w-full" alt="graffiti" />
        </picture>
      </div>
    </header>
  );
};
