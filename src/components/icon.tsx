import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  ArrowDownRight01FreeIcons,
  ArrowUpRight01FreeIcons,
  ArrowLeft01FreeIcons,
  ArrowRight01FreeIcons,
  Notification03FreeIcons,
  Notification01FreeIcons,
  Search01FreeIcons,
  PlusSignFreeIcons,
  Wallet01FreeIcons,
  PiggyBankFreeIcons,
  ChartIncreaseFreeIcons,
  ChartDecreaseFreeIcons,
  CreditCardFreeIcons,
  Coffee02FreeIcons,
  Coffee03FreeIcons,
  ShoppingBag03FreeIcons,
  House03FreeIcons,
  Car03FreeIcons,
  KitchenUtensilsFreeIcons,
  SparklesFreeIcons,
  Pizza02FreeIcons,
  MilkCartonFreeIcons,
  DrinkFreeIcons,
  CookieFreeIcons,
  CroissantFreeIcons,
  AppleFreeIcons,
  FireFreeIcons,
  Tick01FreeIcons,
  Cancel01FreeIcons,
  Target01FreeIcons,
  ShieldKeyFreeIcons,
  SecurityCheckFreeIcons,
  LockedFreeIcons,
  PencilEdit02FreeIcons,
  MoreHorizontalFreeIcons,
} from "@hugeicons/core-free-icons";
import type { ComponentProps } from "react";

type IconProps = Omit<ComponentProps<typeof HugeiconsIcon>, "icon">;

function make(icon: IconSvgElement) {
  return function Icon(props: IconProps) {
    return (
      <HugeiconsIcon
        icon={icon}
        strokeWidth={1.75}
        primaryColor="currentColor"
        secondaryColor="currentColor"
        {...props}
      />
    );
  };
}

// Names match the previous lucide imports so call-sites stay unchanged.
export const ArrowDownRight = make(ArrowDownRight01FreeIcons);
export const ArrowUpRight = make(ArrowUpRight01FreeIcons);
export const ArrowLeft = make(ArrowLeft01FreeIcons);
export const ArrowRight = make(ArrowRight01FreeIcons);
export const Bell = make(Notification03FreeIcons);
export const BellRing = make(Notification01FreeIcons);
export const Search = make(Search01FreeIcons);
export const Plus = make(PlusSignFreeIcons);
export const Wallet = make(Wallet01FreeIcons);
export const PiggyBank = make(PiggyBankFreeIcons);
export const TrendingUp = make(ChartIncreaseFreeIcons);
export const TrendingDown = make(ChartDecreaseFreeIcons);
export const CreditCard = make(CreditCardFreeIcons);
export const Coffee = make(Coffee02FreeIcons);
export const CoffeeToGo = make(Coffee03FreeIcons);
export const ShoppingBag = make(ShoppingBag03FreeIcons);
export const Home = make(House03FreeIcons);
export const Car = make(Car03FreeIcons);
export const Utensils = make(KitchenUtensilsFreeIcons);
export const Sparkles = make(SparklesFreeIcons);
export const Pizza = make(Pizza02FreeIcons);
export const Milk = make(MilkCartonFreeIcons);
export const Beer = make(DrinkFreeIcons);
export const Cookie = make(CookieFreeIcons);
export const Croissant = make(CroissantFreeIcons);
export const Apple = make(AppleFreeIcons);
export const Flame = make(FireFreeIcons);
export const Check = make(Tick01FreeIcons);
export const X = make(Cancel01FreeIcons);
export const Target = make(Target01FreeIcons);
export const ShieldKey = make(ShieldKeyFreeIcons);
export const SecurityCheck = make(SecurityCheckFreeIcons);
export const Locked = make(LockedFreeIcons);
export const Pencil = make(PencilEdit02FreeIcons);
export const MoreHorizontal = make(MoreHorizontalFreeIcons);
