import type { IconType } from "react-icons";
import {
  FaBalanceScale,
  FaBook,
  FaBookOpen,
  FaBullhorn,
  FaBullseye,
  FaCalendarAlt,
  FaChalkboardTeacher,
  FaClock,
  FaEye,
  FaFlask,
  FaGraduationCap,
  FaHandsHelping,
  FaHeart,
  FaHeartbeat,
  FaLanguage,
  FaLaptopCode,
  FaLightbulb,
  FaMicrophoneAlt,
  FaPalette,
  FaShieldAlt,
  FaSmile,
  FaUmbrellaBeach,
  FaUsers,
  FaUserTie,
} from "react-icons/fa";

/**
 * Icons referenced by name from the content files in /src/content.
 * Add an entry here to make a new icon available to content.
 */
export const icons = {
  book: FaBookOpen,
  books: FaBook,
  bullhorn: FaBullhorn,
  bullseye: FaBullseye,
  calendar: FaCalendarAlt,
  clock: FaClock,
  eye: FaEye,
  flask: FaFlask,
  graduation: FaGraduationCap,
  hands: FaHandsHelping,
  heart: FaHeart,
  heartbeat: FaHeartbeat,
  language: FaLanguage,
  laptop: FaLaptopCode,
  lightbulb: FaLightbulb,
  microphone: FaMicrophoneAlt,
  palette: FaPalette,
  scale: FaBalanceScale,
  shield: FaShieldAlt,
  smile: FaSmile,
  teacher: FaChalkboardTeacher,
  umbrella: FaUmbrellaBeach,
  users: FaUsers,
  userTie: FaUserTie,
} satisfies Record<string, IconType>;

export type IconName = keyof typeof icons;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Cmp = icons[name];
  return <Cmp className={className} aria-hidden />;
}
