import iqInnovation from '../assets/sponsors/iq-innovation.png'
import iqInnovationWhite from '../assets/sponsors/iq-innovation-white.png'
import ansys from '../assets/sponsors/ansys.png'
import ansysWhite from '../assets/sponsors/ansys-white.png'
import solidworks from '../assets/sponsors/solidworks.png'
import solidworksWhite from '../assets/sponsors/solidworks-white.png'
import ninetronTech from '../assets/sponsors/ninetron-tech.png'
import ninetronTechWhite from '../assets/sponsors/ninetron-tech-white.png'

// To add a sponsor: put a colour logo and a white version (transparent background) in assets/sponsors
// A sponsor with `popup` is clickable and opens a popup showing `popup.image` and a button to `popup.link`.
// Without a logo it shows as an empty dashed box in the belt.
export const SPONSORS = [
  { name: 'IQ & Innovation', logo: iqInnovation, logoWhite: iqInnovationWhite },
  { name: 'Ansys', logo: ansys, logoWhite: ansysWhite },
  { name: 'SolidWorks', logo: solidworks, logoWhite: solidworksWhite },
  // logoHeight (optional) overrides the belt's default 48px height for this logo
  { name: 'Ninetron Tech', logo: ninetronTech, logoWhite: ninetronTechWhite, logoHeight: 72 },
  // TODO: fill in name, logo, logoWhite, popup.image and popup.link once we have them
  { name: 'Upcoming sponsor', logo: null, logoWhite: null, popup: { image: null, link: null } },
]
