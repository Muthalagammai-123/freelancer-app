import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { notifications } from '@/data/mockData'

export function NotificationDropdown() {
  const unread = notifications.filter((n) => !n.read).length

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unread > 0 && (
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-purple-500 text-[10px] text-white">
              {unread}
            </span>
          )}
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="glass z-50 w-80 rounded-2xl p-2 shadow-2xl"
          sideOffset={8}
          align="end"
        >
          <p className="px-3 py-2 text-sm font-semibold">Notifications</p>
          {notifications.map((n) => (
            <DropdownMenu.Item
              key={n.id}
              className="cursor-pointer rounded-xl px-3 py-2.5 outline-none hover:bg-purple-500/10 focus:bg-purple-500/10"
            >
              <p className={`text-sm font-medium ${!n.read ? 'text-purple-300' : ''}`}>{n.title}</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">{n.body}</p>
              <p className="mt-1 text-[10px] text-[hsl(var(--muted-foreground))]">{n.time}</p>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
