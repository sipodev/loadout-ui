import { type ComponentType, createContext, type ReactElement, use } from "react";
import CarbonHome from "@carbon/icons-react/es/Home.js";
import CarbonSearch from "@carbon/icons-react/es/Search.js";
import CarbonSettings from "@carbon/icons-react/es/Settings.js";
import CarbonUser from "@carbon/icons-react/es/User.js";
import CarbonFavorite from "@carbon/icons-react/es/Favorite.js";
import CarbonEmail from "@carbon/icons-react/es/Email.js";
import CarbonLocked from "@carbon/icons-react/es/Locked.js";
import CarbonAdd from "@carbon/icons-react/es/Add.js";
import CarbonTrashCan from "@carbon/icons-react/es/TrashCan.js";
import CarbonOverflowMenuHorizontal from "@carbon/icons-react/es/OverflowMenuHorizontal.js";
import CarbonNotification from "@carbon/icons-react/es/Notification.js";
import CarbonSecurity from "@carbon/icons-react/es/Security.js";
import CarbonFlash from "@carbon/icons-react/es/Flash.js";
import CarbonPassword from "@carbon/icons-react/es/Password.js";
import CarbonSave from "@carbon/icons-react/es/Save.js";
import CarbonDownload from "@carbon/icons-react/es/Download.js";
import CarbonPlay from "@carbon/icons-react/es/Play.js";
import CarbonRestart from "@carbon/icons-react/es/Restart.js";
import CarbonBareMetalServer from "@carbon/icons-react/es/BareMetalServer.js";
import CarbonTime from "@carbon/icons-react/es/Time.js";
import CarbonCheckmark from "@carbon/icons-react/es/Checkmark.js";
import CarbonSubtract from "@carbon/icons-react/es/Subtract.js";
import CarbonClose from "@carbon/icons-react/es/Close.js";
import CarbonWarningAlt from "@carbon/icons-react/es/WarningAlt.js";
import CarbonCalendar from "@carbon/icons-react/es/Calendar.js";
import CarbonChevronDown from "@carbon/icons-react/es/ChevronDown.js";
import CarbonMap from "@carbon/icons-react/es/Map.js";
import CarbonCurrency from "@carbon/icons-react/es/Currency.js";
import CarbonTrophy from "@carbon/icons-react/es/Trophy.js";
import CarbonTerminal from "@carbon/icons-react/es/Terminal.js";
import CarbonStar from "@carbon/icons-react/es/Star.js";
import { clsx } from "clsx";
import type { IconPackageId } from "loadoutui/loadout";
import {
  Bell as LucideBell,
  Calendar as LucideCalendar,
  Check as LucideCheck,
  ChevronDown as LucideChevronDown,
  Clock as LucideClock,
  Coins as LucideCoins,
  Download as LucideDownload,
  Ellipsis as LucideEllipsis,
  Heart as LucideHeart,
  House as LucideHouse,
  KeyRound as LucideKeyRound,
  Lock as LucideLock,
  Mail as LucideMail,
  Map as LucideMap,
  Minus as LucideMinus,
  Play as LucidePlay,
  Plus as LucidePlus,
  RotateCw as LucideRotateCw,
  Save as LucideSave,
  Search as LucideSearch,
  Server as LucideServer,
  Settings as LucideSettings,
  Shield as LucideShield,
  Star as LucideStar,
  Terminal as LucideTerminal,
  Trash2 as LucideTrash2,
  TriangleAlert as LucideTriangleAlert,
  Trophy as LucideTrophy,
  User as LucideUser,
  X as LucideX,
  Zap as LucideZap,
} from "lucide-react";
import { Bell as PixelBell } from "pixelarticons/react/Bell.js";
import { Calendar as PixelCalendar } from "pixelarticons/react/Calendar.js";
import { Check as PixelCheck } from "pixelarticons/react/Check.js";
import { ChevronDown as PixelChevronDown } from "pixelarticons/react/ChevronDown.js";
import { Clock as PixelClock } from "pixelarticons/react/Clock.js";
import { Close as PixelClose } from "pixelarticons/react/Close.js";
import { Coins as PixelCoins } from "pixelarticons/react/Coins.js";
import { Download as PixelDownload } from "pixelarticons/react/Download.js";
import { Heart as PixelHeart } from "pixelarticons/react/Heart.js";
import { Home as PixelHome } from "pixelarticons/react/Home.js";
import { Key as PixelKey } from "pixelarticons/react/Key.js";
import { Lock as PixelLock } from "pixelarticons/react/Lock.js";
import { Mail as PixelMail } from "pixelarticons/react/Mail.js";
import { Map as PixelMap } from "pixelarticons/react/Map.js";
import { Minus as PixelMinus } from "pixelarticons/react/Minus.js";
import { MoreHorizontal as PixelMoreHorizontal } from "pixelarticons/react/MoreHorizontal.js";
import { Play as PixelPlay } from "pixelarticons/react/Play.js";
import { Plus as PixelPlus } from "pixelarticons/react/Plus.js";
import { Reload as PixelReload } from "pixelarticons/react/Reload.js";
import { Save as PixelSave } from "pixelarticons/react/Save.js";
import { Search as PixelSearch } from "pixelarticons/react/Search.js";
import { Server as PixelServer } from "pixelarticons/react/Server.js";
import { SettingsCog as PixelSettingsCog } from "pixelarticons/react/SettingsCog.js";
import { Shield as PixelShield } from "pixelarticons/react/Shield.js";
import { Star as PixelStar } from "pixelarticons/react/Star.js";
import { Terminal as PixelTerminal } from "pixelarticons/react/Terminal.js";
import { Trash as PixelTrash } from "pixelarticons/react/Trash.js";
import { Trophy as PixelTrophy } from "pixelarticons/react/Trophy.js";
import { User as PixelUser } from "pixelarticons/react/User.js";
import { WarningDiamond as PixelWarningDiamond } from "pixelarticons/react/WarningDiamond.js";
import { Zap as PixelZap } from "pixelarticons/react/Zap.js";

// The packages are imported icon by icon, because each has thousands and the page needs a few.
type IconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

const lucide = {
  home: LucideHouse,
  search: LucideSearch,
  settings: LucideSettings,
  user: LucideUser,
  heart: LucideHeart,
  mail: LucideMail,
  lock: LucideLock,
  plus: LucidePlus,
  trash: LucideTrash2,
  more: LucideEllipsis,
  bell: LucideBell,
  shield: LucideShield,
  zap: LucideZap,
  key: LucideKeyRound,
  save: LucideSave,
  download: LucideDownload,
  play: LucidePlay,
  reload: LucideRotateCw,
  server: LucideServer,
  clock: LucideClock,
  check: LucideCheck,
  minus: LucideMinus,
  close: LucideX,
  alert: LucideTriangleAlert,
  chevronDown: LucideChevronDown,
  calendar: LucideCalendar,
  map: LucideMap,
  coins: LucideCoins,
  trophy: LucideTrophy,
  terminal: LucideTerminal,
  star: LucideStar,
} satisfies Record<string, IconComponent>;

export type IconName = keyof typeof lucide;
type Icons = Record<IconName, IconComponent>;

const pixelarticons: Icons = {
  home: PixelHome,
  search: PixelSearch,
  settings: PixelSettingsCog,
  user: PixelUser,
  heart: PixelHeart,
  mail: PixelMail,
  lock: PixelLock,
  plus: PixelPlus,
  trash: PixelTrash,
  more: PixelMoreHorizontal,
  bell: PixelBell,
  shield: PixelShield,
  zap: PixelZap,
  key: PixelKey,
  save: PixelSave,
  download: PixelDownload,
  play: PixelPlay,
  reload: PixelReload,
  server: PixelServer,
  clock: PixelClock,
  check: PixelCheck,
  minus: PixelMinus,
  close: PixelClose,
  alert: PixelWarningDiamond,
  chevronDown: PixelChevronDown,
  calendar: PixelCalendar,
  map: PixelMap,
  coins: PixelCoins,
  trophy: PixelTrophy,
  terminal: PixelTerminal,
  star: PixelStar,
};

const carbon: Icons = {
  home: CarbonHome,
  search: CarbonSearch,
  settings: CarbonSettings,
  user: CarbonUser,
  heart: CarbonFavorite,
  mail: CarbonEmail,
  lock: CarbonLocked,
  plus: CarbonAdd,
  trash: CarbonTrashCan,
  more: CarbonOverflowMenuHorizontal,
  bell: CarbonNotification,
  shield: CarbonSecurity,
  zap: CarbonFlash,
  key: CarbonPassword,
  save: CarbonSave,
  download: CarbonDownload,
  play: CarbonPlay,
  reload: CarbonRestart,
  server: CarbonBareMetalServer,
  clock: CarbonTime,
  check: CarbonCheckmark,
  minus: CarbonSubtract,
  close: CarbonClose,
  alert: CarbonWarningAlt,
  chevronDown: CarbonChevronDown,
  calendar: CarbonCalendar,
  map: CarbonMap,
  coins: CarbonCurrency,
  trophy: CarbonTrophy,
  terminal: CarbonTerminal,
  star: CarbonStar,
};

export const iconSets: Record<IconPackageId, Icons> = { lucide, pixelarticons, carbon };

/** Which package the icons on the page come from. */
export const IconPackageContext = createContext<IconPackageId>("lucide");

/** An icon from the equipped package, the size of the text beside it. */
export function Ico({ name, className }: { name: IconName; className?: string }): ReactElement {
  const Shape = iconSets[use(IconPackageContext)][name];
  return <Shape aria-hidden="true" className={clsx("shrink-0", className ?? "size-4")} />;
}
