import { CameraIcon, ChartBarIcon, CircleHelpIcon, CommandIcon, DatabaseIcon, FileChartColumnIcon, FileIcon, FileTextIcon, FolderIcon, LayoutDashboardIcon, ListIcon, SearchIcon, Settings2Icon, UsersIcon } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "#/components/ui/sidebar.tsx"
import { NavUser } from "#/components/nav-user.tsx"
import { NavSecondary } from "#/components/nav-secondary.tsx"
import { NavMain } from "#/components/nav-main.tsx"
import { NavDocuments } from "#/components/nav-documents.tsx"

import type * as React from "react"

const data = {
  documents: [
    {
      name: "Data Library",
      icon: (
        <DatabaseIcon
        />
      ),
      url: "#",
    },
    {
      name: "Reports",
      icon: (
        <FileChartColumnIcon
        />
      ),
      url: "#",
    },
    {
      name: "Word Assistant",
      icon: (
        <FileIcon
        />
      ),
      url: "#",
    },
  ],
  navClouds: [
    {
      title: "Capture",
      icon: (
        <CameraIcon
        />
      ),
      isActive: true,
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
      url: "#",
    },
    {
      title: "Proposal",
      icon: (
        <FileTextIcon
        />
      ),
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
      url: "#",
    },
    {
      title: "Prompts",
      icon: (
        <FileTextIcon
        />
      ),
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
      url: "#",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      icon: (
        <LayoutDashboardIcon
        />
      ),
      url: "#",
    },
    {
      title: "Lifecycle",
      icon: (
        <ListIcon
        />
      ),
      url: "#",
    },
    {
      title: "Analytics",
      icon: (
        <ChartBarIcon
        />
      ),
      url: "#",
    },
    {
      title: "Projects",
      icon: (
        <FolderIcon
        />
      ),
      url: "#",
    },
    {
      title: "Team",
      icon: (
        <UsersIcon
        />
      ),
      url: "#",
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      icon: (
        <Settings2Icon
        />
      ),
      url: "#",
    },
    {
      title: "Get Help",
      icon: (
        <CircleHelpIcon
        />
      ),
      url: "#",
    },
    {
      title: "Search",
      icon: (
        <SearchIcon
        />
      ),
      url: "#",
    },
  ],
  user: {
    name: "shadcn",
    avatar: "/avatars/shadcn.jpg",
    email: "m@example.com",
  },
}
export function AppSidebar({ ...properties }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...properties}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<a href="#" />}
            >
              <CommandIcon className="size-5!" />
              <span className="text-base font-semibold">Acme Inc.</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
        <NavSecondary className="mt-auto" items={data.navSecondary} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
