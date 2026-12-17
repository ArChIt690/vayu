import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import LogoLoop from "../../components/reactbits/LogoLoop";
import { SPONSORS } from "../../data/sponsors";

// White logo by default; the original colours fade in on hover
const SponsorLogo = ({ sponsor }) => {
    if (!sponsor.logoWhite) {
        // No logo yet: empty dashed box the same height as the other logos
        return (
            <span className="block h-[var(--logoloop-logoHeight)] w-40 rounded-md border-2 border-dashed border-white/30 transition-colors duration-300 group-hover/item:border-sky-400" />
        );
    }
    return (
        <span className="relative block">
            <img
                src={sponsor.logoWhite}
                alt=""
                draggable={false}
                style={sponsor.logoHeight ? { height: sponsor.logoHeight } : undefined}
                className="block h-[var(--logoloop-logoHeight)] w-auto transition-opacity duration-300 group-hover/item:opacity-0"
            />
            <img
                src={sponsor.logo}
                alt=""
                draggable={false}
                className="absolute inset-0 block h-full w-auto opacity-0 transition-opacity duration-300 group-hover/item:opacity-100"
            />
        </span>
    );
};

const SponsorPopup = ({ sponsor, onClose }) => {
    useEffect(() => {
        if (!sponsor) return undefined;
        const onKeyDown = (event) => event.key === "Escape" && onClose();
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [sponsor, onClose]);

    // Portal to <body> so the blurred belt doesn't trap the fixed overlay
    return createPortal(
        <AnimatePresence>
            {sponsor && (
                <motion.div
                    key="sponsor-popup"
                    className="fixed inset-0 z-[60] grid place-items-center bg-night-950/90 p-4 backdrop-blur-md sm:p-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    role="dialog"
                    aria-modal="true"
                    aria-label={sponsor.name}
                >
                    <motion.div
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.85, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(event) => event.stopPropagation()}
                        className="relative flex w-full max-w-xl flex-col items-center gap-6 rounded-md border border-white/10 bg-night-950 p-6 shadow-2xl"
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close"
                            className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-sm text-slate-400 transition-colors hover:text-white"
                        >
                            ✕
                        </button>

                        {/* Picture */}
                        {sponsor.popup.image ? (
                            <img
                                src={sponsor.popup.image}
                                alt={sponsor.name}
                                className="max-h-[60vh] w-full rounded-sm border border-white/10 object-contain"
                            />
                        ) : (
                            <div className="grid aspect-video w-full place-items-center rounded-sm border-2 border-dashed border-white/20 font-mono text-xs tracking-[0.2em] text-slate-500 uppercase">
                                Picture coming soon
                            </div>
                        )}

                        {/* Link */}
                        {sponsor.popup.link ? (
                            <a
                                href={sponsor.popup.link}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="rounded-sm border border-sky-400 px-6 py-2 font-mono text-xs tracking-[0.2em] text-sky-300 uppercase transition-colors hover:bg-sky-400 hover:text-night-950"
                            >
                                Visit website
                            </a>
                        ) : (
                            <span className="rounded-sm border-2 border-dashed border-white/20 px-6 py-2 font-mono text-xs tracking-[0.2em] text-slate-500 uppercase">
                                Link coming soon
                            </span>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body,
    );
};

const SponsorBelt = () => {
    const [open, setOpen] = useState(null);

    const logos = SPONSORS.map((sponsor) => ({
        title: sponsor.name,
        ariaLabel: sponsor.name,
        node: sponsor.popup ? (
            <button
                type="button"
                onClick={() => setOpen(sponsor)}
                aria-label={sponsor.name}
                className="block cursor-pointer"
            >
                <SponsorLogo sponsor={sponsor} />
            </button>
        ) : (
            <SponsorLogo sponsor={sponsor} />
        ),
    }));

    return (
        <div className="relative py-12">
            <p className="mx-auto mb-6 flex max-w-7xl items-center gap-4 px-4 font-mono text-xs tracking-[0.3em] text-slate-300 uppercase sm:px-8">
                <span className="h-px w-10 bg-linear-to-r from-transparent to-sky-400" aria-hidden="true" />
                Our Sponsors
            </p>
            <div className="border-y border-white/10 bg-night-950/40 py-8 backdrop-blur-sm">
                <LogoLoop logos={logos} speed={60} logoHeight={48} gap={120} pauseOnHover={false} fadeOut ariaLabel="Our sponsors" />
            </div>
            <SponsorPopup sponsor={open} onClose={() => setOpen(null)} />
        </div>
    );
};

export default SponsorBelt;
