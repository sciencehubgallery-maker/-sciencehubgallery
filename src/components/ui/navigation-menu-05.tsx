import {
  Award,
  BookOpen,
  FlaskConical,
  Home,
  Mail,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';

export interface NavMenuItemConfig {
  title: string;
  href: string;
  icon: LucideIcon;
}

export const DEFAULT_NAV_ITEMS: NavMenuItemConfig[] = [
  { title: 'Home', href: '/', icon: Home },
  { title: 'Subjects', href: '/subjects', icon: BookOpen },
  { title: 'Tuition', href: '/tuition', icon: Wallet },
  { title: 'AS Practicals', href: '/practicals', icon: FlaskConical },
  { title: 'Why Us', href: '/why-us', icon: Award },
  { title: 'Contact', href: '/contact', icon: Mail },
];

interface NavigationMenuWithActiveItemProps {
  items?: NavMenuItemConfig[];
  className?: string;
}

export default function NavigationMenuWithActiveItem({
  items = DEFAULT_NAV_ITEMS,
  className,
}: NavigationMenuWithActiveItemProps) {
  const { pathname } = useLocation();

  return (
    <NavigationMenu className={className} aria-label="Main navigation">
      <NavigationMenuList className="space-x-5 xl:space-x-7">
        {items.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href);

          return (
            <NavigationMenuItem key={item.title}>
              <NavigationMenuLink
                active={isActive}
                asChild
                className={cn(
                  'group relative inline-flex h-9 w-max items-center justify-center px-0.5 py-2 text-sm transition-colors',
                  'before:absolute before:inset-x-0 before:bottom-0 before:h-[2px] before:scale-x-0 before:bg-blue-600 before:transition-transform before:duration-200',
                  'text-blue-700 hover:bg-transparent hover:text-blue-500 hover:before:scale-x-100',
                  'focus:bg-transparent focus:text-blue-800 focus:outline-hidden focus:before:scale-x-100',
                  'active:bg-transparent disabled:pointer-events-none disabled:opacity-50',
                  'data-[active]:bg-transparent data-[active]:font-bold data-[active]:text-blue-600 data-[active]:before:scale-x-100',
                  !isActive && 'font-semibold'
                )}
              >
                <Link className="flex flex-row items-center gap-2" to={item.href}>
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span>{item.title}</span>
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
